"""Coordinator: lists tests, caches parsed results forever, backfills history in the background."""
from __future__ import annotations

import asyncio
import logging
from datetime import timedelta

import aiohttp

from homeassistant.config_entries import ConfigEntry
from homeassistant.core import HomeAssistant
from homeassistant.exceptions import ConfigEntryAuthFailed
from homeassistant.helpers import entity_registry as er
from homeassistant.helpers.storage import Store
from homeassistant.helpers.update_coordinator import DataUpdateCoordinator, UpdateFailed
from homeassistant.util import dt as dt_util

from .api import (
    ReefZlementsAuthError,
    ReefZlementsClient,
    ReefZlementsError,
    TestRef,
    TestResult,
)
from .const import BACKFILL_DELAY, DEFAULT_SCAN_HOURS, DOMAIN

_LOGGER = logging.getLogger(__name__)


def sensor_unique_id(entry_id: str, tank: str, key: str) -> str:
    return f"{entry_id}_{tank.lower().replace(' ', '_')}_{key}"


class IcpCoordinator(DataUpdateCoordinator[dict[str, list[TestResult]]]):
    """data: tank name -> results sorted oldest..newest."""

    def __init__(self, hass: HomeAssistant, entry: ConfigEntry, client: ReefZlementsClient) -> None:
        super().__init__(
            hass, _LOGGER, name=DOMAIN, config_entry=entry,
            update_interval=timedelta(hours=DEFAULT_SCAN_HOURS),
        )
        self.entry = entry
        self.client = client
        self._store: Store = Store(hass, 1, f"{DOMAIN}_{entry.entry_id}_v2")  # v2: results include the health gradient
        self._cache: dict[str, TestResult] = {}
        self._loaded = False
        self._pending: list[TestRef] = []
        self._backfill_task: asyncio.Task | None = None
        self.backfill_remaining = 0

    # ---- cache
    async def _load(self) -> None:
        if self._loaded:
            return
        raw = await self._store.async_load() or {}
        self._cache = {b: TestResult.from_dict(d) for b, d in raw.items()}
        self._loaded = True

    async def _save(self) -> None:
        await self._store.async_save({b: r.as_dict() for b, r in self._cache.items()})

    def _build(self) -> dict[str, list[TestResult]]:
        out: dict[str, list[TestResult]] = {}
        for r in self._cache.values():
            out.setdefault(r.tank, []).append(r)
        for lst in out.values():
            lst.sort(key=lambda r: r.measured)
        return out

    # ---- polling
    async def _async_update_data(self) -> dict[str, list[TestResult]]:
        await self._load()
        try:
            tests = await self.client.async_get_tests()
            missing = [t for t in tests if t.barcode not in self._cache]
            if missing:
                # Fetch the newest inline so sensors exist immediately; rest goes to backfill.
                first = missing[0]
                self._cache[first.barcode] = await self.client.async_get_result(first)
                await self._save()
                self._pending = missing[1:]
        except ReefZlementsAuthError as err:
            raise ConfigEntryAuthFailed(str(err)) from err
        except (ReefZlementsError, aiohttp.ClientError, asyncio.TimeoutError) as err:
            if self._cache:  # keep serving cached data
                _LOGGER.warning("Update failed, using cached results: %s", err)
                return self._build()
            raise UpdateFailed(str(err)) from err
        self.backfill_remaining = len(self._pending)
        if self._pending and self._backfill_task is None:
            self.start_backfill()
        return self._build()

    # ---- background backfill
    def start_backfill(self) -> None:
        if self._backfill_task or not self._pending:
            return
        self._backfill_task = self.entry.async_create_background_task(
            self.hass, self._backfill(), f"{DOMAIN}_backfill"
        )

    def stop_backfill(self) -> None:
        if self._backfill_task:
            self._backfill_task.cancel()
            self._backfill_task = None

    async def _backfill(self) -> None:
        try:
            while self._pending:
                ref = self._pending[0]
                try:
                    self._cache[ref.barcode] = await self.client.async_get_result(ref)
                except (ReefZlementsError, aiohttp.ClientError, asyncio.TimeoutError) as err:
                    _LOGGER.warning("Backfill of %s failed (will retry next refresh): %s", ref.barcode, err)
                    break
                self._pending.pop(0)
                self.backfill_remaining = len(self._pending)
                await self._save()
                await asyncio.sleep(BACKFILL_DELAY)
            self.async_set_updated_data(self._build())
            await self.async_import_statistics()
        finally:
            self._backfill_task = None

    # ---- history -> long-term statistics of the sensor entities
    async def async_import_statistics(self) -> None:
        try:
            from homeassistant.components.recorder.models import StatisticData, StatisticMetaData
            from homeassistant.components.recorder.statistics import async_import_statistics
        except ImportError:  # pragma: no cover
            _LOGGER.warning("Recorder statistics API unavailable; skipping history import")
            return
        registry = er.async_get(self.hass)
        for tank, results in (self.data or {}).items():
            by_key: dict[str, list] = {}
            for r in results:
                for e in r.elements:
                    if e.value is not None:
                        by_key.setdefault(e.key, []).append((r.measured, e))
            for key, points in by_key.items():
                entity_id = registry.async_get_entity_id(
                    "sensor", DOMAIN, sensor_unique_id(self.entry.entry_id, tank, key)
                )
                if not entity_id:
                    continue
                stats = []
                for measured, e in points:
                    start = dt_util.as_utc(dt_util.start_of_local_day(measured) + timedelta(hours=12))
                    stats.append(StatisticData(start=start, mean=e.value, min=e.value, max=e.value))
                meta = {
                    "has_mean": True,
                    "has_sum": False,
                    "name": None,
                    "source": "recorder",
                    "statistic_id": entity_id,
                    "unit_of_measurement": points[-1][1].unit,
                }
                try:  # newer HA versions want mean_type / unit_class
                    from homeassistant.components.recorder.models import StatisticMeanType

                    meta["mean_type"] = StatisticMeanType.ARITHMETIC
                    meta["unit_class"] = None
                except ImportError:
                    pass
                async_import_statistics(self.hass, StatisticMetaData(**meta), stats)
