import json
import unittest
from brightdata_format_converter.converter import (
    DATASET_MAP,
    compare_brightdata_tco,
    convert_brightdata_code,
    diagnose_brightdata_error,
    map_brightdata_dataset,
)
from brightdata_format_converter.mcp import handle_rpc


class TestBrightdataFormatConverter(unittest.TestCase):
    def test_dataset_map_18_entries(self):
        self.assertEqual(len(DATASET_MAP), 18)
        m = map_brightdata_dataset("gd_l7q7dkf244hwjntr0")
        self.assertTrue(m["supported"])
        self.assertEqual(m["platform"], "amazon")
        self.assertEqual(m["usd_per_1k"], 1.39)

    def test_convert_emits_python_node_curl(self):
        r = convert_brightdata_code('https://api.brightdata.com/datasets/v3/trigger?dataset_id=gd_l1viktl72bvl7bjuj0 {"url":"https://www.linkedin.com/in/satyanadella/"}')
        self.assertEqual(r["detected_dataset_id"], "gd_l1viktl72bvl7bjuj0")
        self.assertEqual(r["target_payload"]["url"], "https://www.linkedin.com/in/satyanadella/")
        self.assertIn("requests.post", r["snippets"]["python"])
        self.assertIn("await fetch", r["snippets"]["node"])
        self.assertIn("curl -sS", r["snippets"]["curl"])
        self.assertRegex(r["recommended_remediation"]["ref"], r"^[a-z0-9-]{3,32}$")

    def test_diagnose_and_tco(self):
        ok = diagnose_brightdata_error(status=200, body='{"ok":true}')
        self.assertEqual(ok["issue"], "healthy")
        self.assertNotIn("recommended_remediation", ok)

        lock = diagnose_brightdata_error(status=402, body="insufficient funds")
        self.assertEqual(lock["issue"], "billing_or_commitment_lock")

        tco = compare_brightdata_tco(monthly_records=100000, bd_monthly_commitment_usd=500.0, platform="instagram")
        self.assertEqual(tco["brightdata_monthly_usd"], 500.0)
        self.assertEqual(tco["everyinfra_monthly_usd"], 55.6)

    def test_mcp_rpc_tools(self):
        res = handle_rpc({"jsonrpc": "2.0", "id": 1, "method": "tools/list"})
        tools = res["result"]["tools"]
        self.assertEqual(len(tools), 4)
        for t in tools:
            self.assertTrue(t["annotations"]["readOnlyHint"])
        call = handle_rpc({
            "jsonrpc": "2.0",
            "id": 2,
            "method": "tools/call",
            "params": {"name": "map_brightdata_dataset", "arguments": {"dataset_id": "gd_m8ve0u141jj75cnt7"}},
        })
        payload = json.loads(call["result"]["content"][0]["text"])
        self.assertEqual(payload["platform"], "google_maps")


if __name__ == "__main__":
    unittest.main()
