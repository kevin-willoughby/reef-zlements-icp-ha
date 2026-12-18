"""Proof-of-concept client for icp.reef-zlements.com (WordPress/WooCommerce, HTML scraping)."""
from __future__ import annotations

import html as htmllib
import json
import re
from pathlib import Path

import aiohttp
from yarl import URL

BASE = "https://icp.reef-zlements.com"
UA = "Mozilla/5.0 (compatible; HomeAssistant reef-zlements-icp)"
COOKIE_FILE = Path.home() / ".config" / "reef-zlements-icp" / "cookies.json"


class AuthError(Exception):
    pass


def save_cookies(session: aiohttp.ClientSession) -> None:
    jar = {c.key: c.value for c in session.cookie_jar}
    COOKIE_FILE.parent.mkdir(parents=True, exist_ok=True)
    COOKIE_FILE.write_text(json.dumps(jar))
    COOKIE_FILE.chmod(0o600)


def make_session(use_saved_cookies: bool = True) -> aiohttp.ClientSession:
    s = aiohttp.ClientSession(headers={"User-Agent": UA})
    if use_saved_cookies and COOKIE_FILE.exists():
        s.cookie_jar.update_cookies(json.loads(COOKIE_FILE.read_text()), URL(BASE))
    return s


async def login(session: aiohttp.ClientSession, username: str, password: str) -> None:
    async with session.get(f"{BASE}/my-account-new/") as r:
        page = await r.text()
    m = re.search(r'name="woocommerce-login-nonce" value="([0-9a-f]+)"', page)
    if not m:
        if "customer-logout" in page:
            return  # already logged in
        raise AuthError("login nonce not found")
    data = {
        "username": username,
        "password": password,
        "rememberme": "forever",
        "woocommerce-login-nonce": m.group(1),
        "_wp_http_referer": "/my-account-new/",
        "login": "Log in",
    }
    async with session.post(f"{BASE}/my-account-new/", data=data) as r:
        body = await r.text()
    if "customer-logout" not in body:
        raise AuthError("login failed (no logout link in response)")


async def get_html(session: aiohttp.ClientSession, path: str, **params) -> str:
    async with session.get(f"{BASE}{path}", params=params or None) as r:
        text = await r.text()
    if "customer-logout" not in text and "woocommerce-login-nonce" in text:
        raise AuthError("session expired")
    return text


def parse_test_list(page: str) -> list[dict]:
    out = []
    for m in re.finditer(
        r'<a class="button-record" href="/icp-eos-analysis/\?barcode=([^&"]+)&tank_name=([^"]*)">\s*([^<\s]+)\s*<i>\s*([\d/]+)\s*</i>',
        page,
    ):
        out.append({"barcode": m.group(1), "tank": htmllib.unescape(m.group(2)), "date": m.group(4)})
    return out


def _txt(s: str) -> str:
    return re.sub(r"\s+", " ", htmllib.unescape(re.sub(r"<[^>]+>", "", s))).strip()


def parse_result(page: str) -> dict:
    """Parse one icp-eos-analysis page into meta + element rows."""
    meta = {}
    m = re.search(r"Measurement Date\s*</strong>\s*:\s*([^<]+)", page)
    meta["measurement_date"] = m.group(1).strip() if m else None
    m = re.search(r"Tank Name\s*</strong>\s*:\s*([^<]+)", page)
    meta["tank"] = m.group(1).strip() if m else None
    m = re.search(r"Tank Volume\(Litres\)\s*</strong>\s*:\s*([^<]+)", page)
    meta["volume_l"] = m.group(1).strip() if m else None
    m = re.search(r'"dates":\[([^\]]*)\]', page)
    meta["history_dates"] = json.loads("[" + m.group(1) + "]") if m else []

    # Analysis tab body: from the 'contnet' table up to the next tab pane
    start = page.index('id="contnet"')
    end = page.find('id="profile2"', start)
    body = page[start:end if end > 0 else None]

    elements, group = [], None
    # split on <tr ...> boundaries
    for tr in re.split(r"(?=<tr[\s>])", body):
        g = re.match(r'<tr class="group[^"]*"><td colspan="8">(.*?)</td>', tr, re.S)
        if g:
            group = _txt(g.group(1))
            continue
        e = re.search(r'<span class="elem_block[^>]*>(.*?)</span>', tr, re.S)
        if not e:
            continue
        cells = re.findall(r"<td[^>]*>(.*?)</td>", tr, re.S)
        if len(cells) < 5:
            continue
        cmp = re.search(r'data-value="([^"]+)"', tr)
        ptr = re.search(r'class="pointer[^"]*"[^>]*margin-left:\s*([\d.\-]+)%', tr)
        elements.append(
            {
                "group": group,
                "symbol": _txt(e.group(1)),
                "name": _txt(cells[1]),
                "value_raw": _txt(cells[2]),
                "set_point": _txt(cells[3]),
                "desired": _txt(cells[4]),
                "compare_key": cmp.group(1) if cmp else None,
                "health_pct": float(ptr.group(1)) if ptr else None,
            }
        )
    return {"meta": meta, "elements": elements}


async def compare(session: aiohttp.ClientSession, key: str, tank: str, color: str = "1", ro: str = "0") -> str:
    """Raw vtrs_compare response (history for one element)."""
    async with session.post(
        f"{BASE}/wp-admin/admin-ajax.php",
        data={"action": "vtrs_compare", "value": key, "color": color, "ro": ro, "tank_name": tank},
    ) as r:
        return await r.text()
