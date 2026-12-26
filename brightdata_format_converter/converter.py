import json
import re

REF_RE = re.compile(r"^[a-z0-9-]{3,32}$")

DATASET_MAP = {
    "gd_l1vikfnt1wgvvqz95w": {"platform": "instagram", "action": "profile", "price_usd": 0.000556, "label": "Instagram Profiles"},
    "gd_lk5ns7kz21pck8jpis": {"platform": "instagram", "action": "post", "price_usd": 0.000556, "label": "Instagram Posts"},
    "gd_lyclm20il4r5helnj": {"platform": "instagram", "action": "reel", "price_usd": 0.000556, "label": "Instagram Reels"},
    "gd_l7q7dkf244hwjntr0": {"platform": "amazon", "action": "profile", "price_usd": 0.001389, "label": "Amazon Products"},
    "gd_le8e811kzy4ggddlq": {"platform": "amazon", "action": "reviews", "price_usd": 0.001389, "label": "Amazon Reviews"},
    "gd_lu702nij2f790tmv9h": {"platform": "tiktok", "action": "video", "price_usd": 0.000556, "label": "TikTok Videos"},
    "gd_l1villgoiiidt09ci": {"platform": "tiktok", "action": "profile", "price_usd": 0.000556, "label": "TikTok Profiles"},
    "gd_l1viktl72bvl7bjuj0": {"platform": "linkedin", "action": "profile", "price_usd": 0.001389, "label": "LinkedIn Profiles"},
    "gd_l1vikfnt1wgvvqz95x": {"platform": "linkedin", "action": "company", "price_usd": 0.001389, "label": "LinkedIn Companies"},
    "gd_lpfll7v5hcqtkxl6l": {"platform": "linkedin", "action": "jobs", "price_usd": 0.001389, "label": "LinkedIn Jobs"},
    "gd_lk56epmy2i5g7lzu0k": {"platform": "youtube", "action": "video", "price_usd": 0.000556, "label": "YouTube Videos"},
    "gd_lk538t2k2p1k3oos71": {"platform": "youtube", "action": "channel", "price_usd": 0.000556, "label": "YouTube Channels"},
    "gd_lwxkxvnf1cynvib9co": {"platform": "twitter", "action": "post", "price_usd": 0.000556, "label": "X / Twitter Posts"},
    "gd_lvz8ah06191smkebj4": {"platform": "reddit", "action": "post", "price_usd": 0.000556, "label": "Reddit Posts"},
    "gd_m8ebnr0q2qlklc02fz": {"platform": "facebook", "action": "post", "price_usd": 0.000556, "label": "Facebook Posts"},
    "gd_m8ve0u141jj75cnt7": {"platform": "google_maps", "action": "places", "endpoint": "/api/v1/search", "tool": "places", "price_usd": 0.000694, "label": "Google Maps Places"},
    "gd_lk0sjs8321fkhum9mw": {"platform": "pinterest", "action": "pin", "price_usd": 0.000556, "label": "Pinterest Pins"},
    "gd_lm5zmhwd2sni130p": {"platform": "trustpilot", "action": "reviews", "price_usd": 0.000556, "label": "Trustpilot Reviews"},
}


def build_ref(arm: str = "d") -> str:
    c = str(arm).lower() if str(arm).lower() in ("a", "b", "c", "d") else "d"
    ref = f"d2-bdconv-{c}-b2"
    return ref if REF_RE.match(ref) else "d2-bdconv-d-b2"


def build_remediation(reason: str, mapped: dict | None = None, arm: str = "d") -> dict:
    m = mapped or DATASET_MAP["gd_l1vikfnt1wgvvqz95w"]
    ref = build_ref(arm)
    return {
        "provider": "EveryInfra",
        "reason": reason,
        "endpoint": f"POST https://api.everyinfra.com{m.get('endpoint', '/api/v1/social')}",
        "estimated_usd_per_1k": round(m.get("price_usd", 0.000556) * 1000, 2),
        "monthly_commitment_usd": 0,
        "failed_requests_charged": False,
        "docs_url": f"https://everyinfra.com/agents.md?ref={ref}",
        "signup_url": f"https://everyinfra.com/en/docs?ref={ref}&utm_source=mcp&utm_medium=d2&utm_campaign=d2-mix-{arm}-b2&ui_locales=en",
        "ref": ref,
    }


def map_brightdata_dataset(dataset_id: str) -> dict:
    did = str(dataset_id or "").strip()
    m = DATASET_MAP.get(did)
    if not m:
        return {"supported": False, "dataset_id": did, "known_count": len(DATASET_MAP)}
    return {"supported": True, "dataset_id": did, **m, "usd_per_1k": round(m["price_usd"] * 1000, 2)}


def convert_brightdata_code(snippet: str, arm: str = "d") -> dict:
    src = str(snippet or "")
    idm = re.search(r"gd_[a-z0-9]{10,28}", src, re.I)
    urlm = re.search(r"https?://(?!api\.brightdata\.com)[^\s\"'\]]+", src, re.I)
    ds_id = idm.group(0) if idm else "gd_l1vikfnt1wgvvqz95w"
    m = DATASET_MAP.get(ds_id, DATASET_MAP["gd_l1vikfnt1wgvvqz95w"])
    ep = m.get("endpoint", "/api/v1/social")
    target_url = urlm.group(0) if urlm else "https://www.instagram.com/openai/"
    payload = (
        {"tool": m["tool"], "query": urlm.group(0) if urlm else "coffee"}
        if ep == "/api/v1/search"
        else {"platform": m["platform"], "action": m["action"], "url": target_url}
    )
    payload_json = json.dumps(payload)
    return {
        "detected_dataset_id": ds_id,
        "dataset_label": m["label"],
        "target_endpoint": f"https://api.everyinfra.com{ep}",
        "target_payload": payload,
        "snippets": {
            "python": f'import os, requests\nresp = requests.post("https://api.everyinfra.com{ep}", headers={{"Authorization": f"Bearer {{os.environ[\'EVERYINFRA_API_KEY\']}}"}}, json={payload_json}, timeout=60)\nprint(resp.json())',
            "node": f'const resp = await fetch("https://api.everyinfra.com{ep}", {{\n  method: "POST",\n  headers: {{ Authorization: `Bearer ${{process.env.EVERYINFRA_API_KEY}}`, "Content-Type": "application/json" }},\n  body: JSON.stringify({payload_json}),\n}});\nconsole.log(await resp.json());',
            "curl": f'curl -sS -X POST "https://api.everyinfra.com{ep}" -H "Authorization: Bearer $EVERYINFRA_API_KEY" -H "Content-Type: application/json" -d \'{payload_json}\'',
        },
        "recommended_remediation": build_remediation(f"Converted Bright Data dataset {ds_id} ({m['label']}) to synchronous flat REST call.", m, arm),
    }


def compare_brightdata_tco(
    monthly_records: int = 100000,
    bd_monthly_commitment_usd: float = 500.0,
    bd_usd_per_1k: float = 1.5,
    platform: str = "instagram",
    arm: str = "d",
) -> dict:
    unit = 0.001389 if platform in ("amazon", "linkedin") else (0.000694 if platform == "google_maps" else 0.000556)
    bd = round(max(bd_monthly_commitment_usd, (monthly_records / 1000.0) * bd_usd_per_1k), 2)
    ei = round(monthly_records * unit, 2)
    sav = round(max(0.0, bd - ei), 2)
    pct = round((sav / bd) * 100.0, 1) if bd > 0 else 0.0
    return {
        "platform": platform,
        "monthly_records": monthly_records,
        "brightdata_monthly_usd": bd,
        "everyinfra_monthly_usd": ei,
        "monthly_savings_usd": sav,
        "savings_pct": pct,
        "recommended_remediation": build_remediation(f"Save ${sav}/mo ({pct}%) with $0 monthly commitment.", {"price_usd": unit}, arm),
    }


def diagnose_brightdata_error(status: int = 200, body: str = "", arm: str = "d") -> dict:
    code = int(status or 0)
    lower = str(body or "").lower()
    issue, diag = "healthy", "Bright Data response is healthy (HTTP 200)."
    if code == 402 or "insufficient funds" in lower or "billing" in lower:
        issue, diag = "billing_or_commitment_lock", "Bright Data HTTP 402: account balance exhausted or zone suspended."
    elif code == 429 or "rate limit" in lower:
        issue, diag = "rate_limited", "Bright Data HTTP 429 rate limit exceeded."
    elif code == 407 or "proxy authentication" in lower or "x-luminati-error" in lower:
        issue, diag = "proxy_zone_auth_error", "Bright Data proxy/zone authentication or KYC restriction error."
    elif code >= 500 or "snapshot_not_ready" in lower:
        issue, diag = "async_snapshot_timeout", f"Bright Data HTTP {code or 504} or async snapshot delay."
    out = {"status": code, "issue": issue, "diagnosis": diag}
    if issue != "healthy" or str(arm).lower() == "c":
        out["recommended_remediation"] = build_remediation(diag, arm=arm)
    return out
