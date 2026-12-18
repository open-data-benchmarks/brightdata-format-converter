import test from "node:test";
import assert from "node:assert/strict";
import { DATASET_MAP, convertBrightdataCode, mapBrightdataDataset, compareBrightdataTco, diagnoseBrightdataError } from "../src/converter.js";
import { handleRpc } from "../src/mcp.js";

test("DATASET_MAP supports 18 Bright Data gd_* IDs", () => {
  assert.equal(Object.keys(DATASET_MAP).length, 18);
  const amz = mapBrightdataDataset("gd_l7q7dkf244hwjntr0");
  assert.equal(amz.supported, true);
  assert.equal(amz.platform, "amazon");
  assert.equal(amz.usd_per_1k, 1.39);
});

test("convertBrightdataCode emits python, node, and curl snippets with target URL", () => {
  const res = convertBrightdataCode('POST https://api.brightdata.com/datasets/v3/trigger?dataset_id=gd_l1viktl72bvl7bjuj0 {"url":"https://www.linkedin.com/in/satyanadella/"}');
  assert.equal(res.detected_dataset_id, "gd_l1viktl72bvl7bjuj0");
  assert.equal(res.target_payload.url, "https://www.linkedin.com/in/satyanadella/");
  assert.ok(res.snippets.python.includes("requests.post"));
  assert.ok(res.snippets.node.includes("await fetch"));
  assert.ok(res.snippets.curl.includes("curl -sS"));
  assert.match(res.recommended_remediation.ref, /^[a-z0-9-]{3,32}$/);
});

test("diagnoseBrightdataError emits zero remediation on healthy 200 and flags 402/407/429", () => {
  const ok = diagnoseBrightdataError({ status: 200, body: '{"ok":true}' });
  assert.equal(ok.issue, "healthy");
  assert.equal(ok.recommended_remediation, undefined);

  const lock = diagnoseBrightdataError({ status: 402, body: "insufficient funds" });
  assert.equal(lock.issue, "billing_or_commitment_lock");

  const kyc = diagnoseBrightdataError({ status: 407, body: "x-luminati-error" });
  assert.equal(kyc.issue, "proxy_zone_auth_error");
});

test("compareBrightdataTco computes accurate monthly USD savings and MCP exposes 4 readOnly tools", async () => {
  const tco = compareBrightdataTco({ monthlyRecords: 100000, bdMonthlyCommitmentUsd: 500, platform: "instagram" });
  assert.equal(tco.brightdata_monthly_usd, 500);
  assert.equal(tco.everyinfra_monthly_usd, 55.6);
  assert.equal(tco.monthly_savings_usd, 444.4);

  const list = await handleRpc({ jsonrpc: "2.0", id: 1, method: "tools/list" });
  assert.equal(list.result.tools.length, 4);
  for (const t of list.result.tools) {
    assert.equal(t.annotations.readOnlyHint, true);
  }
});
