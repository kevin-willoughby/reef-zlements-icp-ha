"""Button: pull the latest results from the site (there is no automatic polling)."""
from __future__ import annotations

from homeassistant.components.button import ButtonEntity
from homeassistant.config_entries import ConfigEntry
from homeassistant.core import HomeAssistant
from homeassistant.helpers.device_registry import DeviceInfo
from homeassistant.helpers.entity_platform import AddEntitiesCallback

from .const import DOMAIN
from .coordinator import IcpCoordinator


async def async_setup_entry(hass: HomeAssistant, entry: ConfigEntry, async_add_entities: AddEntitiesCallback) -> None:
    async_add_entities([RefreshButton(hass.data[DOMAIN][entry.entry_id], entry)])


class RefreshButton(ButtonEntity):
    _attr_has_entity_name = True
    _attr_name = "Refresh results"
    _attr_icon = "mdi:refresh"

    def __init__(self, coordinator: IcpCoordinator, entry: ConfigEntry) -> None:
        self._coordinator = coordinator
        self._attr_unique_id = f"{entry.entry_id}_refresh"
        self._attr_device_info = DeviceInfo(
            identifiers={(DOMAIN, entry.entry_id)},
            name="Reef Zlements ICP",
            manufacturer="Reef Zlements",
            model="Account",
        )

    @property
    def extra_state_attributes(self) -> dict:
        return {"icp_refresh": True}  # lets the dashboard card find this button

    async def async_press(self) -> None:
        await self._coordinator.async_refresh_now()
