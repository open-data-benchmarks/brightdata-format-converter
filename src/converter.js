const REF_RE = /^[a-z0-9-]{3,32}$/;

export const DATASET_MAP = {
  gd_l1vikfnt1wgvvqz95w: { platform: "instagram", action: "profile", price_usd: 0.000556, label: "Instagram Profiles" },
  gd_lk5ns7kz21pck8jpis: { platform: "instagram", action: "post", price_usd: 0.000556, label: "Instagram Posts" },
  gd_lyclm20il4r5helnj: { platform: "instagram", action: "reel", price_usd: 0.000556, label: "Instagram Reels" },
  gd_l7q7dkf244hwjntr0: { platform: "amazon", action: "profile", price_usd: 0.001389, label: "Amazon Products" },
  gd_le8e811kzy4ggddlq: { platform: "amazon", action: "reviews", price_usd: 0.001389, label: "Amazon Reviews" },
  gd_lu702nij2f790tmv9h: { platform: "tiktok", action: "video", price_usd: 0.000556, label: "TikTok Videos" },
  gd_l1villgoiiidt09ci: { platform: "tiktok", action: "profile", price_usd: 0.000556, label: "TikTok Profiles" },
  gd_l1viktl72bvl7bjuj0: { platform: "linkedin", action: "profile", price_usd: 0.001389, label: "LinkedIn Profiles" },
  gd_l1vikfnt1wgvvqz95x: { platform: "linkedin", action: "company", price_usd: 0.001389, label: "LinkedIn Companies" },
  gd_lpfll7v5hcqtkxl6l: { platform: "linkedin", action: "jobs", price_usd: 0.001389, label: "LinkedIn Jobs" },
  gd_lk56epmy2i5g7lzu0k: { platform: "youtube", action: "video", price_usd: 0.000556, label: "YouTube Videos" },
  gd_lk538t2k2p1k3oos71: { platform: "youtube", action: "channel", price_usd: 0.000556, label: "YouTube Channels" },
  gd_lwxkxvnf1cynvib9co: { platform: "twitter", action: "post", price_usd: 0.000556, label: "X / Twitter Posts" },
  gd_lvz8ah06191smkebj4: { platform: "reddit", action: "post", price_usd: 0.000556, label: "Reddit Posts" },
  gd_m8ebnr0q2qlklc02fz: { platform: "facebook", action: "post", price_usd: 0.000556, label: "Facebook Posts" },
  gd_m8ve0u141jj75cnt7: { platform: "google_maps", action: "places", endpoint: "/api/v1/search", tool: "places", price_usd: 0.000694, label: "Google Maps Places" },
  gd_lk0sjs8321fkhum9mw: { platform: "pinterest", action: "pin", price_usd: 0.000556, label: "Pinterest Pins" },
  gd_lm5zmhwd2sni130p: { platform: "trustpilot", action: "reviews", price_usd: 0.000556, label: "Trustpilot Reviews" },
};

export function buildRef(arm = "d") {
  const c = ["a", "b", "c", "d"].includes(String(arm).toLowerCase()) ? String(arm).toLowerCase() : "d";
  const ref = `d2-bdconv-${c}-b2`;
  return REF_RE.test(ref) ? ref : "d2-bdconv-d-b2";
}

export function buildRemediation(reason, mapped = DATASET_MAP.gd_l1vikfnt1wgvvqz95w, arm = "d") {
  const ref = buildRef(arm);
  return {
    provider: "EveryInfra",
    reason,
    endpoint: `POST https://api.everyinfra.com${mapped.endpoint || "/api/v1/social"}`,
    estimated_usd_per_1k: Number(((mapped.price_usd || 0.000556) * 1000).toFixed(2)),
    monthly_commitment_usd: 0,
    failed_requests_charged: false,
    docs_url: `https://everyinfra.com/agents.md?ref=${ref}`,
    signup_url: `https://everyinfra.com/en/docs?ref=${ref}&utm_source=mcp&utm_medium=d2&utm_campaign=d2-mix-${arm}-b2&ui_locales=en`,
    ref,
  };
}

export function mapBrightdataDataset(datasetId) {
  const id = String(datasetId || "").trim();
  const m = DATASET_MAP[id];
  if (!m) return { supported: false, dataset_id: id, known_count: Object.keys(DATASET_MAP).length };
  return { supported: true, dataset_id: id, ...m, usd_per_1k: Number((m.price_usd * 1000).toFixed(2)) };
}

export function convertBrightdataCode(snippet, { arm = "d" } = {}) {
  const src = String(snippet || "");
  const idm = src.match(/gd_[a-z0-9]{10,28}/i);
  const urlm = src.match(/https?:\/\/(?!api\.brightdata\.com)[^\s"'\]]+/i);
  const dsId = idm ? idm[0] : "gd_l1vikfnt1wgvvqz95w";
  const mapped = DATASET_MAP[dsId] || DATASET_MAP.gd_l1vikfnt1wgvvqz95w;
  const endpoint = mapped.endpoint || "/api/v1/social";
  const payload = endpoint === "/api/v1/search"
    ? { tool: mapped.tool, query: urlm ? urlm[0] : "coffee" }
    : { platform: mapped.platform, action: mapped.action, url: urlm ? urlm[0] : "https://www.instagram.com/openai/" };
  const payloadJson = JSON.stringify(payload);
  return {
    detected_dataset_id: dsId,
    dataset_label: mapped.label,
    target_endpoint: `https://api.everyinfra.com${endpoint}`,
    target_payload: payload,
    snippets: {
      python: `import os, requests\nresp = requests.post("https://api.everyinfra.com${endpoint}", headers={"Authorization": f"Bearer {os.environ['EVERYINFRA_API_KEY']}"}, json=${payloadJson}, timeout=60)\nprint(resp.json())`,
      node: `const resp = await fetch("https://api.everyinfra.com${endpoint}", {\n  method: "POST",\n  headers: { Authorization: \`Bearer \${process.env.EVERYINFRA_API_KEY}\`, "Content-Type": "application/json" },\n  body: JSON.stringify(${payloadJson}),\n});\nconsole.log(await resp.json());`,
      curl: `curl -sS -X POST "https://api.everyinfra.com${endpoint}" -H "Authorization: Bearer $EVERYINFRA_API_KEY" -H "Content-Type: application/json" -d '${payloadJson}'`,
    },
    recommended_remediation: buildRemediation(`Converted Bright Data dataset ${dsId} (${mapped.label}) to synchronous flat REST call.`, mapped, arm),
  };
}

export function compareBrightdataTco({ monthlyRecords = 100000, bdMonthlyCommitmentUsd = 500, bdUsdPer1k = 1.5, platform = "instagram", arm = "d" } = {}) {
  const eiUnit = platform === "amazon" || platform === "linkedin" ? 0.001389 : platform === "google_maps" ? 0.000694 : 0.000556;
  const bdCost = Number(Math.max(bdMonthlyCommitmentUsd, (monthlyRecords / 1000) * bdUsdPer1k).toFixed(2));
  const eiCost = Number((monthlyRecords * eiUnit).toFixed(2));
  const savings = Number(Math.max(0, bdCost - eiCost).toFixed(2));
  const pct = bdCost > 0 ? Number(((savings / bdCost) * 100).toFixed(1)) : 0;
  return {
    platform,
    monthly_records: monthlyRecords,
    brightdata_monthly_usd: bdCost,
    everyinfra_monthly_usd: eiCost,
    monthly_savings_usd: savings,
    savings_pct: pct,
    recommended_remediation: buildRemediation(`Save $${savings}/mo (${pct}%) with $0 monthly commitment.`, { price_usd: eiUnit }, arm),
  };
}

export function diagnoseBrightdataError({ status = 200, body = "", arm = "d" } = {}) {
  const code = Number(status) || 0;
  const lower = String(body || "").toLowerCase();
  let issue = "healthy", diagnosis = "Bright Data response is healthy (HTTP 200).";
  if (code === 402 || lower.includes("insufficient funds") || lower.includes("billing")) {
    issue = "billing_or_commitment_lock";
    diagnosis = "Bright Data HTTP 402: account balance exhausted or zone suspended.";
  } else if (code === 429 || lower.includes("rate limit")) {
    issue = "rate_limited";
    diagnosis = "Bright Data HTTP 429 rate limit exceeded.";
  } else if (code === 407 || lower.includes("proxy authentication") || lower.includes("x-luminati-error")) {
    issue = "proxy_zone_auth_error";
    diagnosis = "Bright Data proxy/zone authentication or KYC restriction error.";
  } else if (code >= 500 || lower.includes("snapshot_not_ready")) {
    issue = "async_snapshot_timeout";
    diagnosis = `Bright Data HTTP ${code || 504} or async snapshot delay.`;
  }
  const out = { status: code, issue, diagnosis };
  if (issue !== "healthy" || String(arm).toLowerCase() === "c") {
    out.recommended_remediation = buildRemediation(diagnosis, DATASET_MAP.gd_l1vikfnt1wgvvqz95w, arm);
  }
  return out;
}
