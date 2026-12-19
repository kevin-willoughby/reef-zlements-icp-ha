"""Sensors: one per element per tank, plus a 'last test' date sensor."""
from __future__ import annotations

from datetime import date
from typing import Any

from homeassistant.components.sensor import SensorDeviceClass, SensorEntity
from homeassistant.config_entries import ConfigEntry
from homeassistant.core import HomeAssistant
from homeassistant.helpers.device_registry import DeviceInfo
from homeassistant.helpers.entity_platform import AddEntitiesCallback
from homeassistant.helpers.update_coordinator import CoordinatorEntity

from .api import Element, TestResult, parse_range
from .const import DISABLED_BY_DEFAULT_GROUPS, DOMAIN
from .coordinator import IcpCoordinator, history_statistic_id, sensor_unique_id


def _device(entry: ConfigEntry, tank: str) -> DeviceInfo:
    return DeviceInfo(
        identifiers={(DOMAIN, f"{entry.entry_id}_{tank}")},
        name=f"ICP {tank}",
        manufacturer="Reef Zlements",
        model="ICP-OES analysis",
    )


async def async_setup_entry(hass: HomeAssistant, entry: ConfigEntry, async_add_entities: AddEntitiesCallback) -> None:
    coordinator: IcpCoordinator = hass.data[DOMAIN][entry.entry_id]
    known: set[str] = set()

    def _add() -> None:
        new: list[SensorEntity] = []
        for tank, results in (coordinator.data or {}).items():
            uid = sensor_unique_id(entry.entry_id, tank, "last_test")
            if uid not in known:
                known.add(uid)
                new.append(LastTestSensor(coordinator, entry, tank))
            for e in results[-1].elements:
                uid = sensor_unique_id(entry.entry_id, tank, e.key)
                if uid not in known:
                    known.add(uid)
                    new.append(ElementSensor(coordinator, entry, tank, e))
        if new:
            async_add_entities(new)

    _add()
    entry.async_on_unload(coordinator.async_add_listener(_add))


class _Base(CoordinatorEntity[IcpCoordinator], SensorEntity):
    _attr_has_entity_name = True

    def __init__(self, coordinator: IcpCoordinator, entry: ConfigEntry, tank: str) -> None:
        super().__init__(coordinator)
        self._tank = tank
        self._attr_device_info = _device(entry, tank)

    def _latest(self) -> TestResult | None:
        results = (self.coordinator.data or {}).get(self._tank)
        return results[-1] if results else None


class ElementSensor(_Base):
    # No state_class on purpose: that would make the recorder add its own statistics row every day with the same
    # value. The real history is imported as external statistics (see coordinator.async_import_statistics).

    def __init__(self, coordinator, entry, tank: str, element: Element) -> None:
        super().__init__(coordinator, entry, tank)
        self._key = element.key
        self._attr_unique_id = sensor_unique_id(entry.entry_id, tank, element.key)
        self._attr_name = element.name
        self._attr_native_unit_of_measurement = element.unit
        self._attr_entity_registry_enabled_default = element.group not in DISABLED_BY_DEFAULT_GROUPS

    def _element(self) -> Element | None:
        latest = self._latest()
        return next((e for e in latest.elements if e.key == self._key), None) if latest else None

    @property
    def native_value(self) -> float | None:
        e = self._element()
        return e.value if e else None

    @property
    def extra_state_attributes(self) -> dict[str, Any]:
        e, latest = self._element(), self._latest()
        if not e or not latest:
            return {}
        sp_min, sp_max = parse_range(e.set_point)
        desired, _ = parse_range(e.desired)
        prev_value = prev_date = None
        results = (self.coordinator.data or {}).get(self._tank, [])
        if len(results) > 1:
            prev = results[-2]
            pe = next((x for x in prev.elements if x.key == self._key), None)
            if pe is not None:
                prev_value, prev_date = pe.value, prev.measured.isoformat()
        return {
            "tank": self._tank,
            "group": e.group,
            "symbol": e.symbol,
            "set_point": e.set_point,
            "set_point_min": sp_min,
            "set_point_max": sp_max,
            "desired_level": e.desired,
            "desired_value": desired,
            "health_position_pct": e.health_pct,
            "health_gradient": e.health_gradient,
            "below_detection_limit": e.below_lod,
            "test_date": latest.measured.isoformat(),
            "barcode": latest.barcode,
            "previous_value": prev_value,
            "previous_test_date": prev_date,
            "history_statistic_id": history_statistic_id(self.coordinator.entry.entry_id, self._tank, self._key),
            "last_checked": self.coordinator.last_checked.isoformat() if self.coordinator.last_checked else None,
        }


class LastTestSensor(_Base):
    _attr_device_class = SensorDeviceClass.DATE
    _attr_name = "Last test"

    def __init__(self, coordinator, entry, tank: str) -> None:
        super().__init__(coordinator, entry, tank)
        self._attr_unique_id = sensor_unique_id(entry.entry_id, tank, "last_test")

    @property
    def native_value(self) -> date | None:
        latest = self._latest()
        return latest.measured if latest else None

    @property
    def extra_state_attributes(self) -> dict[str, Any]:
        results = (self.coordinator.data or {}).get(self._tank, [])
        return {
            "barcode": results[-1].barcode if results else None,
            "tests_loaded": len(results),
            "history_backfill_remaining": self.coordinator.backfill_remaining,
        }
