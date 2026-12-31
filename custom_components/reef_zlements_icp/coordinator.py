"""Coordinator: caches parsed results forever; pulls from the site only when asked (button) or on first setup."""
from __future__ import annotations

import asyncio
import hashlib
import logging
import re
from datetime import datetime, timedelta

import aiohttp

from homeassistant.components.recorder import get_instance
from homeassistant.components.recorder.models import StatisticData, StatisticMetaData
from homeassistant.components.recorder.statistics import async_add_external_statistics
from homeassistant.config_entries import ConfigEntry
from homeassistant.core import HomeAssistant
from homeassistant.exceptions import ConfigEntryAuthFailed, HomeAssistantError
from homeassistant.helpers import entity_registry as er
from homeassistant.helpers.storage import Store
from homeassistant.helpers.update_coordinator import DataUpdateCoordinator, UpdateFailed
from homeassistant.util import dt as dt_util, slugify

from .api import (
    ReefZlementsAuthError,
    ReefZlementsClient,
    ReefZlementsError,
    TestRef,
    TestResult,
)
from .const import BACKFILL_DELAY, DOMAIN

try:  # newer HA versions want mean_type / unit_class
    from homeassistant.components.recorder.models import StatisticMeanType
except ImportError:  # pragma: no cover
    StatisticMeanType = None

_LOGGER = logging.getLogger(__name__)

STATS_VERSION = 2  # 2: history lives in external statistics, not in the sensors' own statistics


def _slug(s: str) -> str:
    return re.sub(r"[^a-z0-9]+", "_", s.lower()).strip("_")


def _tank_slug(tank: str) -> str:
    """Tank part of a statistic id: never empty, and distinct for tanks named in other scripts."""
    if tank.isascii() and (slug := _slug(tank)):
        return slug  # unchanged from earlier versions, so existing history keeps its id
    # Transliteration can map different names to the same text, so add a hash of the real name.
    return f"{slugify(tank).strip('_')}_{hashlib.sha1(tank.encode()).hexdigest()[:8]}".strip("_")


def sensor_unique_id(entry_id: str, tank: str, key: str) -> str:
    return f"{entry_id}_{tank.lower().replace(' ', '_')}_{key}"


def history_statistic_id(entry_id: str, tank: str, key: str) -> str:
    """External statistic id that holds an element's test history (not touched by the recorder's own compilation)."""
    return f"{DOMAIN}:{entry_id[-8:].lower()}_{_tank_slug(tank)}_{_slug(key)}"


class IcpCoordinator(DataUpdateCoordinator[dict[str, list[TestResult]]]):
    """data: tank name -> results sorted oldest..newest.

    There is deliberately no polling: a test is run at most about once a month, so the site is only contacted on
    first setup (nothing cached yet), when a backfill is still unfinished, or when the refresh button is pressed.
    """

    def __init__(self, hass: HomeAssistant, entry: ConfigEntry, client: ReefZlementsClient) -> None:
        super().__init__(hass, _LOGGER, name=DOMAIN, config_entry=entry, update_interval=None)
        self.entry = entry
        self.client = client
        self._store: Store = Store(hass, 1, f"{DOMAIN}_{entry.entry_id}_v2")  # results incl. health gradient
        self._meta: Store = Store(hass, 1, f"{DOMAIN}_{entry.entry_id}_meta")
        self._cache: dict[str, TestResult] = {}
        self._loaded = False
        self._force = False
        self._pending: list[TestRef] = []
        self._stats_version = 0
        self.last_checked: datetime | None = None
        self._backfill_task: asyncio.Task | None = None
        self.backfill_remaining = 0

    # ---- cache
    async def _load(self) -> None:
        if self._loaded:
            return
        raw = await self._store.async_load() or {}
        self._cache = {b: TestResult.from_dict(d) for b, d in raw.items()}
        meta = await self._meta.async_load() or {}
        self._stats_version = meta.get("stats_version", 0)
        self._pending = [TestRef(**r) for r in meta.get("pending", []) if r["barcode"] not in self._cache]
        if meta.get("last_checked"):
            self.last_checked = dt_util.parse_datetime(meta["last_checked"])
        self.backfill_remaining = len(self._pending)
        self._loaded = True

    async def _save(self) -> None:
        await self._store.async_save({b: r.as_dict() for b, r in self._cache.items()})
        await self._save_meta()

    async def _save_meta(self) -> None:
        await self._meta.async_save(
            {
                "stats_version": self._stats_version,
                "pending": [r.__dict__ for r in self._pending],
                "last_checked": self.last_checked.isoformat() if self.last_checked else None,
            }
        )

    def _build(self) -> dict[str, list[TestResult]]:
        out: dict[str, list[TestResult]] = {}
        for r in self._cache.values():
            out.setdefault(r.tank, []).append(r)
        for lst in out.values():
            lst.sort(key=lambda r: r.measured)
        return out

    # ---- pulling from the site (setup with empty cache, or the refresh button)
    async def _async_update_data(self) -> dict[str, list[TestResult]]:
        await self._load()
        if self._cache and not self._force:
            return self._build()  # startup with data already cached: no network
        try:
            tests = await self.client.async_get_tests()
            missing = [t for t in tests if t.barcode not in self._cache]
            if missing:
                # Newest first inline so sensors exist at once; the rest is backfilled in the background.
                first = missing[0]
                self._cache[first.barcode] = await self.client.async_get_result(first)
                self._pending = missing[1:]
            self.last_checked = dt_util.utcnow()
            await self._save()
        except ReefZlementsAuthError as err:
            raise ConfigEntryAuthFailed(str(err)) from err
        except (ReefZlementsError, aiohttp.ClientError, asyncio.TimeoutError) as err:
            if self._cache:
                _LOGGER.warning("Refresh failed, keeping cached results: %s", err)
                return self._build()
            raise UpdateFailed(str(err)) from err
        self.backfill_remaining = len(self._pending)
        self.start_backfill()
        return self._build()

    async def async_refresh_now(self) -> None:
        """Pull from the site now (refresh button)."""
        self._force = True
        try:
            await self.async_refresh()
        finally:
            self._force = False
        if not self.last_update_success:
            raise HomeAssistantError("Could not refresh Reef Zlements ICP results (see the log)")
        await self.async_import_statistics()

    # ---- background backfill (resumes after a restart because the pending list is persisted)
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
                    _LOGGER.warning("Backfill of %s failed (press refresh to retry): %s", ref.barcode, err)
                    break
                self._pending.pop(0)
                self.backfill_remaining = len(self._pending)
                await self._save()
                await asyncio.sleep(BACKFILL_DELAY)
            self.async_set_updated_data(self._build())
            await self.async_import_statistics()
        finally:
            self._backfill_task = None

    # ---- history -> external statistics (one row per real test; the recorder never adds to these)
    async def async_import_statistics(self) -> None:
        if self._stats_version < STATS_VERSION:
            # One-time clean-up: older versions kept history in the sensors' own statistics, which the recorder
            # also fills every day with the current value (duplicate rows). Drop those, history is rebuilt below.
            registry = er.async_get(self.hass)
            ids = [
                e.entity_id
                for e in er.async_entries_for_config_entry(registry, self.entry.entry_id)
                if e.domain == "sensor"
            ]
            if ids:
                get_instance(self.hass).async_clear_statistics(ids)
            self._stats_version = STATS_VERSION
            await self._save_meta()

        for tank, results in (self.data or {}).items():
            by_key: dict[str, list] = {}
            for r in results:
                for e in r.elements:
                    if e.value is not None:
                        by_key.setdefault(e.key, []).append((r.measured, e))
            for key, points in by_key.items():
                stats = []
                for measured, e in points:
                    noon = dt_util.start_of_local_day(measured) + timedelta(hours=12)
                    # Statistics must start on a UTC hour, which local noon is not in e.g. India (UTC+5:30).
                    start = dt_util.as_utc(noon).replace(minute=0, second=0, microsecond=0)
                    stats.append(StatisticData(start=start, mean=e.value, min=e.value, max=e.value))
                meta = {
                    "has_mean": True,
                    "has_sum": False,
                    "name": f"ICP {tank} {points[-1][1].name}",
                    "source": DOMAIN,
                    "statistic_id": history_statistic_id(self.entry.entry_id, tank, key),
                    "unit_of_measurement": points[-1][1].unit,
                }
                if StatisticMeanType is not None:
                    meta["mean_type"] = StatisticMeanType.ARITHMETIC
                    meta["unit_class"] = None
                async_add_external_statistics(self.hass, StatisticMetaData(**meta), stats)
