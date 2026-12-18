import asyncio, json
import ze_client as ze
async def main():
    async with ze.make_session() as s:
        tests = ze.parse_test_list(await ze.get_html(s, "/my-account-new/test-record/?style=new"))
        t = tests[0]
        p = ze.parse_result(await ze.get_html(s, "/icp-eos-analysis/", barcode=t["barcode"], tank_name=t["tank"]))
        n = len(p["meta"]["history_dates"]); bad = []
        print("history dates", n, p["meta"]["history_dates"][-3:], "list dates", [x["date"] for x in tests[:3]])
        for e in p["elements"]:
            raw = await ze.compare(s, e["compare_key"], t["tank"])
            try: d = json.loads(raw)["data"]
            except Exception as ex: bad.append((e["name"], raw[:80])); continue
            d = d or []; last = d[-1] if d else None
            flag = "" if len(d) == n else f" LEN{len(d)}"
            print(f"{e['name'][:28]:28} page={e['value_raw']:>16} hist_last={last}{flag}")
            await asyncio.sleep(0.3)
        print("bad:", bad)
asyncio.run(main())
