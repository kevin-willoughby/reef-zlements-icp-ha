"""Shared fixtures. Nothing here touches the real website."""
from datetime import date
from pathlib import Path
from unittest.mock import patch

import pytest

from custom_components.reef_zlements_icp.api import Element, TestRef, TestResult


@pytest.fixture
async def ha(recorder_mock, enable_custom_integrations, hass):
    """Home Assistant with a recorder, and without the web frontend (only the card needs it)."""
    hass.config.components.update({"http", "frontend"})
    with patch("custom_components.reef_zlements_icp.CARD_FILE", Path("/nonexistent")):
        yield hass


@pytest.fixture
def site():
    """Fake the website: one test result for each tank name put in the returned list."""
    tanks: list[str] = []

    async def get_tests(client):
        return [TestRef(f"B{i}", name, "01/12/2026") for i, name in enumerate(tanks)]

    async def get_result(client, ref):
        element = Element("Base Parameters", "KH", "Alkalinity", "alkalinity", 8.0, False, "dKH", "7-9", "8", 50.0)
        return TestResult(ref.barcode, ref.tank, date(2026, 12, 1), None, [element])

    base = "custom_components.reef_zlements_icp.api.ReefZlementsClient"
    with (
        patch(f"{base}.async_get_tests", get_tests),
        patch(f"{base}.async_get_result", get_result),
        patch("custom_components.reef_zlements_icp.coordinator.BACKFILL_DELAY", 0),
    ):
        yield tanks
