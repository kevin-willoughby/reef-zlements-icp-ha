"""Uses saved cookies (no password). Dumps raw + parsed data to ./out for inspection."""
import asyncio, json
from pathlib import Path
import ze_client as ze

OUT = Path(__file__).parent / "out"

async def main():
    OUT.mkdir(exist_ok=True)
    async with ze.make_session() as s:
        page = await ze.get_html(s, "/my-account-new/test-record/?style=new")
        tests = ze.parse_test_list(page)
        print(f"{len(tests)} tests; latest: {tests[0] if tests else None}")
        latest = tests[0]
        res = await ze.get_html(s, "/icp-eos-analysis/", barcode=latest["barcode"], tank_name=latest["tank"])
        parsed = ze.parse_result(res)
        (OUT / "latest_parsed.json").write_text(json.dumps(parsed, indent=1))
        print(f"{len(parsed['elements'])} elements parsed; {len(parsed['meta']['history_dates'])} history dates")
        keys = [e["compare_key"] for e in parsed["elements"] if e["compare_key"]]
        for k in keys[:3] + ["Copper"]:
            raw = await ze.compare(s, k, latest["tank"])
            (OUT / f"compare_{k}.json").write_text(raw)
            print(k, "->", raw[:300])
asyncio.run(main())
