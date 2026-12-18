"""Reef Zlements ICP: ICP-OES test results from icp.reef-zlements.com."""
from __future__ import annotations

from homeassistant.config_entries import ConfigEntry
from homeassistant.const import CONF_PASSWORD, CONF_USERNAME, Platform
from homeassistant.core import HomeAssistant
from homeassistant.helpers.aiohttp_client import async_create_clientsession

from .api import ReefZlementsClient
from .const import DOMAIN
from .coordinator import IcpCoordinator

PLATFORMS: list[Platform] = [Platform.SENSOR]


async def async_setup_entry(hass: HomeAssistant, entry: ConfigEntry) -> bool:
    # Own session => own cookie jar (the site uses cookie auth).
    session = async_create_clientsession(hass)
    entry.async_on_unload(session.close)
    client = ReefZlementsClient(session, entry.data[CONF_USERNAME], entry.data[CONF_PASSWORD])

    coordinator = IcpCoordinator(hass, entry, client)
    await coordinator.async_config_entry_first_refresh()
    hass.data.setdefault(DOMAIN, {})[entry.entry_id] = coordinator

    await hass.config_entries.async_forward_entry_setups(entry, PLATFORMS)
    # Entities now exist in the registry: push history into their statistics.
    await coordinator.async_import_statistics()
    coordinator.start_backfill()
    return True


async def async_unload_entry(hass: HomeAssistant, entry: ConfigEntry) -> bool:
    coordinator: IcpCoordinator = hass.data[DOMAIN][entry.entry_id]
    coordinator.stop_backfill()
    ok = await hass.config_entries.async_unload_platforms(entry, PLATFORMS)
    if ok:
        hass.data[DOMAIN].pop(entry.entry_id)
    return ok
