"""Client + parsers for icp.reef-zlements.com (a WordPress/WooCommerce site: HTML scraping)."""
from __future__ import annotations

import html as htmllib
import re
from dataclasses import dataclass, field
from datetime import date, datetime
from typing import Any

import aiohttp

from .const import BASE_URL

USER_AGENT = "Mozilla/5.0 (compatible; HomeAssistant reef_zlements_icp)"
REQUEST_TIMEOUT = aiohttp.ClientTimeout(total=60)


class ReefZlementsError(Exception):
    """Base error."""


class ReefZlementsAuthError(ReefZlementsError):
    """Login rejected."""


@dataclass
class TestRef:
    barcode: str
    tank: str
    list_date: str


@dataclass
class Element:
    group: str | None
    symbol: str
    name: str
    key: str  # stable id (the site's compare key, else slug of name)
    value: float | None  # None only if unparseable; '< LOD' -> 0.0
    below_lod: bool
    unit: str | None
    set_point: str
    desired: str
    health_pct: float | None
    health_gradient: str | None = None  # the site's own green/amber/red bar (CSS gradient stops)

    def as_dict(self) -> dict[str, Any]:
        return self.__dict__.copy()


@dataclass
class TestResult:
    barcode: str
    tank: str
    measured: date
    volume_l: str | None
    elements: list[Element] = field(default_factory=list)

    def as_dict(self) -> dict[str, Any]:
        return {
            "barcode": self.barcode,
            "tank": self.tank,
            "measured": self.measured.isoformat(),
            "volume_l": self.volume_l,
            "elements": [e.as_dict() for e in self.elements],
        }

    @classmethod
    def from_dict(cls, d: dict[str, Any]) -> "TestResult":
        return cls(
            d["barcode"], d["tank"], date.fromisoformat(d["measured"]), d.get("volume_l"),
            [Element(**e) for e in d["elements"]],
        )


# ---------------------------------------------------------------- parsing

def _text(s: str) -> str:
    return re.sub(r"\s+", " ", htmllib.unescape(re.sub(r"</?[A-Za-z!][^>]*>", "", s))).strip()


def _slug(s: str) -> str:
    return re.sub(r"[^a-z0-9]+", "_", s.lower()).strip("_")


def parse_test_list(page: str) -> list[TestRef]:
    out = []
    for m in re.finditer(
        r'<a class="button-record" href="/icp-eos-analysis/\?barcode=([^&"]+)&(?:amp;)?tank_name=([^"]*)">\s*[^<\s]+\s*<i>\s*([\d/]+)\s*</i>',
        page,
    ):
        out.append(TestRef(m.group(1), htmllib.unescape(m.group(2)), m.group(3)))
    return out


_VALUE_RE = re.compile(r"^\s*(?:(<\s*LOD)|(-?[\d,]*\.?\d+))\s*(\S*)", re.I)
_UNIT_MAP = {"sg": None, "mg/l": "mg/L", "µg/l": "µg/L", "ppt": "ppt", "ppm": "ppm"}


def parse_value(raw: str) -> tuple[float | None, bool, str | None]:
    """'7.292 dKH' / '33.53ppt' / '< LOD' -> (value, below_lod, unit)."""
    m = _VALUE_RE.match(raw)
    if not m:
        return None, False, None
    if m.group(1):
        return 0.0, True, None
    unit = m.group(3) or None
    if unit:
        unit = _UNIT_MAP.get(unit.lower(), unit)
    return float(m.group(2).replace(",", "")), False, unit


def parse_range(text: str) -> tuple[float | None, float | None]:
    """'6.2 - 8.5 dKH' -> (6.2, 8.5); single number -> (n, n); otherwise (None, None)."""
    nums = re.findall(r"-?\d[\d,]*\.?\d*", text or "")
    if len(nums) >= 2:
        return float(nums[0].replace(",", "")), float(nums[1].replace(",", ""))
    if len(nums) == 1:
        v = float(nums[0].replace(",", ""))
        return v, v
    return None, None


def _unit_from_text(*texts: str) -> str | None:
    for t in texts:
        m = re.search(r"[\d.]\s*([A-Za-zµ/%][^\s\d]*)\s*$", t)
        if m:
            return _UNIT_MAP.get(m.group(1).lower(), m.group(1))
    return None


def parse_result(page: str, barcode: str = "", tank: str = "") -> TestResult:
    m = re.search(r"Measurement Date\s*</strong>\s*:\s*([^<]+)", page)
    if not m:
        raise ReefZlementsError("Measurement date not found")
    measured = datetime.strptime(m.group(1).strip(), "%b %d %Y").date()
    m = re.search(r"Tank Name\s*</strong>\s*:\s*([^<]+)", page)
    tank = (m.group(1).strip() if m else tank) or tank
    m = re.search(r"Tank Volume\(Litres\)\s*</strong>\s*:\s*([^<]+)", page)
    volume = m.group(1).strip() if m else None

    start = page.find('id="contnet"')
    if start < 0:
        raise ReefZlementsError("Results table not found")
    end = page.find('id="profile2"', start)
    body = page[start : end if end > 0 else None]

    elements: list[Element] = []
    group = None
    for tr in re.split(r"(?=<tr[\s>])", body):
        g = re.match(r'<tr class="group[^"]*"><td colspan="8">(.*?)</td>', tr, re.S)
        if g:
            group = _text(g.group(1))
            continue
        sym = re.search(r'<span class="elem_block[^>]*>(.*?)</span>', tr, re.S)
        if not sym:
            continue
        # Some rows leave <td> unclosed, so split on opening tags rather than pairing.
        cells = [_text(c) for c in re.split(r"<td[^>]*>", tr)[1:]]
        if len(cells) < 5:
            continue
        name = cells[1]
        value, lod, unit = parse_value(cells[2])
        set_point, desired = cells[3], cells[4]
        if unit is None:
            unit = _unit_from_text(set_point, desired)
        cmp = re.search(r'data-value="([^"]+)"', tr)
        grad = re.search(r'class="zeegraph" style="background-image:\s*linear-gradient\(([^)]*)\)', tr)
        ptr = re.search(r'class="pointer[^"]*"[^>]*margin-left:\s*(-?[\d.]+)%', tr)
        elements.append(
            Element(
                group=group,
                symbol=_text(sym.group(1)),
                name=name,
                key=_slug(cmp.group(1) if cmp else name),
                value=value,
                below_lod=lod,
                unit=unit,
                set_point=set_point,
                desired=desired,
                health_pct=float(ptr.group(1)) if ptr else None,
                health_gradient=grad.group(1).strip() if grad else None,
            )
        )
    if not elements:
        raise ReefZlementsError("No elements parsed")
    return TestResult(barcode, tank, measured, volume, elements)


# ---------------------------------------------------------------- client

class ReefZlementsClient:
    """Cookie-session client. Pass a session with its OWN cookie jar."""

    def __init__(self, session: aiohttp.ClientSession, username: str, password: str) -> None:
        self._s = session
        self._user = username
        self._pass = password
        self._logged_in = False

    async def _get(self, path: str, **params: str) -> str:
        async with self._s.get(
            f"{BASE_URL}{path}", params=params or None,
            headers={"User-Agent": USER_AGENT}, timeout=REQUEST_TIMEOUT,
        ) as r:
            if r.status >= 400:
                raise ReefZlementsError(f"HTTP {r.status} for {path}")
            return await r.text()

    async def async_login(self) -> None:
        page = await self._get("/my-account-new/")
        if "customer-logout" in page:
            self._logged_in = True
            return
        m = re.search(r'name="woocommerce-login-nonce" value="([0-9a-f]+)"', page)
        if not m:
            raise ReefZlementsError("Login form not found (site layout changed?)")
        data = {
            "username": self._user,
            "password": self._pass,
            "rememberme": "forever",
            "woocommerce-login-nonce": m.group(1),
            "_wp_http_referer": "/my-account-new/",
            "login": "Log in",
        }
        async with self._s.post(
            f"{BASE_URL}/my-account-new/", data=data,
            headers={"User-Agent": USER_AGENT}, timeout=REQUEST_TIMEOUT,
        ) as r:
            body = await r.text()
        if "customer-logout" not in body:
            raise ReefZlementsAuthError("Invalid username or password")
        self._logged_in = True

    async def _authed_get(self, path: str, **params: str) -> str:
        if not self._logged_in:
            await self.async_login()
        page = await self._get(path, **params)
        if "customer-logout" not in page and "woocommerce-login-nonce" in page:
            self._logged_in = False
            await self.async_login()
            page = await self._get(path, **params)
        return page

    async def async_get_tests(self) -> list[TestRef]:
        page = await self._authed_get("/my-account-new/test-record/", style="new")
        return parse_test_list(page)

    async def async_get_result(self, ref: TestRef) -> TestResult:
        page = await self._authed_get("/icp-eos-analysis/", barcode=ref.barcode, tank_name=ref.tank)
        return parse_result(page, ref.barcode, ref.tank)
