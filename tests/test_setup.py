"""Setup, unload and login, run inside a real Home Assistant."""
from unittest.mock import patch

import pytest
from pytest_homeassistant_custom_component.common import MockConfigEntry
from pytest_homeassistant_custom_component.components.recorder.common import async_wait_recording_done

from homeassistant.components.recorder import get_instance
from homeassistant.components.recorder.statistics import list_statistic_ids
from homeassistant.config_entries import ConfigEntryState

from custom_components.reef_zlements_icp.api import ReefZlementsAuthError, ReefZlementsError
from custom_components.reef_zlements_icp.const import DOMAIN

LOGIN = {"username": "a@example.com", "password": "x"}
CLOSE_WARNING = "closes the Home Assistant aiohttp session"


def _entry(hass):
    entry = MockConfigEntry(domain=DOMAIN, data=LOGIN)
    entry.add_to_hass(hass)
    return entry


async def test_setup_with_non_latin_tank_names(ha, site):
    site.extend(["Риф", "海水缸"])
    entry = _entry(ha)
    assert await ha.config_entries.async_setup(entry.entry_id)
    await ha.async_block_till_done(wait_background_tasks=True)
    await async_wait_recording_done(ha)

    assert entry.state is ConfigEntryState.LOADED
    stats = await get_instance(ha).async_add_executor_job(list_statistic_ids, ha)
    assert len([s for s in stats if s["source"] == DOMAIN]) == 2


async def test_unload_does_not_close_the_session(ha, site, caplog):
    site.append("Reef")
    entry = _entry(ha)
    assert await ha.config_entries.async_setup(entry.entry_id)
    await ha.async_block_till_done(wait_background_tasks=True)

    assert await ha.config_entries.async_unload(entry.entry_id)
    await ha.async_block_till_done()
    assert CLOSE_WARNING not in caplog.text


@pytest.mark.parametrize(
    ("error", "expected"),
    [(None, None), (ReefZlementsAuthError, "invalid_auth"), (ReefZlementsError, "cannot_connect")],
)
async def test_login_does_not_close_the_session(ha, site, caplog, error, expected):
    with patch(
        "custom_components.reef_zlements_icp.api.ReefZlementsClient.async_login", side_effect=error
    ):
        result = await ha.config_entries.flow.async_init(DOMAIN, context={"source": "user"}, data=LOGIN)
        await ha.async_block_till_done(wait_background_tasks=True)

    assert result.get("errors", {}).get("base") == expected
    assert CLOSE_WARNING not in caplog.text


@pytest.mark.parametrize(
    "zone",
    ["UTC", "Asia/Kolkata", "Asia/Kathmandu", "Australia/Adelaide", "Australia/Darwin", "America/St_Johns"],
)
async def test_setup_in_any_time_zone(ha, site, zone):
    """Home Assistant only accepts statistics that start on the hour, also when local noon is not on a UTC hour."""
    await ha.config.async_set_time_zone(zone)
    site.append("Reef")
    entry = _entry(ha)
    assert await ha.config_entries.async_setup(entry.entry_id)
    await ha.async_block_till_done(wait_background_tasks=True)
    await async_wait_recording_done(ha)

    assert entry.state is ConfigEntryState.LOADED
    stats = await get_instance(ha).async_add_executor_job(list_statistic_ids, ha)
    assert [s for s in stats if s["source"] == DOMAIN]
