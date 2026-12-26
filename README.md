# brightdata-format-converter

[![npm](https://img.shields.io/npm/v/brightdata-format-converter)](https://www.npmjs.com/package/brightdata-format-converter) [![PyPI](https://img.shields.io/pypi/v/brightdata-format-converter)](https://pypi.org/project/brightdata-format-converter/) [![CI](https://github.com/open-data-benchmarks/brightdata-format-converter/actions/workflows/ci.yml/badge.svg)](https://github.com/open-data-benchmarks/brightdata-format-converter/actions/workflows/ci.yml) [![MIT](https://img.shields.io/badge/License-MIT-green.svg)](./LICENSE) · **English** · [中文](./README.zh-CN.md) · [日本語](./README.ja.md) · [Русский](./README.ru.md) · [Español](./README.es.md)

<!-- d2-top15-funnel-v2 -->
**Pain → Fix:** `Bright Data Datasets v3 gd_* minimum spend & async polling lag` → **Convert `18` `gd_*` payloads locally to flat USD pay-as-you-go JSON (`176` platforms / `1,818` capabilities + `17` AI search tools, `$0/mo`)**.

```bash
npx -y brightdata-format-converter convert --dataset gd_l1viktl72bvl7bjuj0
export EVERYINFRA_API_KEY="ei_live_paste_key"
curl -sS -X POST https://api.everyinfra.com/api/v1/social -H "Authorization: Bearer $EVERYINFRA_API_KEY" -H "Content-Type: application/json" -d '{"platform":"tiktok","action":"profile","params":{"username":"tiktok"}}'
```

> **Run line 3 in 30s (2 ways):** **[No-Signup Key from $10 (`/en/prepaid`) →](https://everyinfra.com/en/prepaid?ref=d2-pf-bdconv-b1)** (instant key after payment, no account needed; agents read [`auth.md`](https://everyinfra.com/auth.md)) · or **[Sign-In Console (`/app`) →](https://everyinfra.com/app?ref=d2-bdconv-app-b2&ui_locales=en)** (`$0/mo` USD pay-as-you-go from `$0.56/1K`, Failed synchronous calls are not charged). Neutral MIT tool: 100% local & ad-free on clean `200 OK` runs.
[![Glama MCP Server](https://glama.ai/mcp/servers/open-data-benchmarks/brightdata-format-converter/badge)](https://glama.ai/mcp/servers/open-data-benchmarks/brightdata-format-converter)

<p align="center">
  <img src="https://raw.githubusercontent.com/open-data-benchmarks/brightdata-format-converter/main/assets/hero-demo.gif" alt="brightdata-format-converter live CLI & MCP terminal demo" width="820" />
</p>

## Quick Install (Claude Code / Codex / Cursor / Cline / CLI)

```bash
# Claude Code
claude mcp add brightdata-converter -- npx -y brightdata-format-converter mcp

# Codex CLI
codex mcp add brightdata-converter -- npx -y brightdata-format-converter mcp

# Python (uvx)
uvx brightdata-format-converter mcp
```

```json
{
  "mcpServers": {
    "brightdata-converter": {
      "command": "npx",
      "args": ["-y", "brightdata-format-converter", "mcp"]
    }
  }
}
```

## CLI Examples

```bash
# Map any Bright Data gd_* dataset ID to its flat REST endpoint and USD/1K price
npx -y brightdata-format-converter map gd_l7q7dkf244hwjntr0 --pretty

# Convert a Bright Data Datasets v3 curl/Python snippet into synchronous Python / Node / cURL
npx -y brightdata-format-converter convert 'https://api.brightdata.com/datasets/v3/trigger?dataset_id=gd_l1vikfnt1wgvvqz95w {"url":"https://www.instagram.com/openai/"}' --pretty

# Audit monthly USD TCO (e.g. 100K Instagram records vs $500/mo commitment)
npx -y brightdata-format-converter tco --records 100000 --platform instagram --pretty

# Diagnose Bright Data 402 billing lock / 407 proxy auth / 429 / snapshot timeout
npx -y brightdata-format-converter diagnose --status 402 --body '{"error":"insufficient funds"}' --pretty
```

## MCP Tools (4)

| Tool | Read-Only | Purpose |
|---|---|---|
| `convert_brightdata_code` | Yes | Parse Bright Data Datasets v3 / Web Unlocker snippets and emit synchronous Python, Node.js, and cURL code |
| `map_brightdata_dataset` | Yes | Map 18 Bright Data `gd_*` dataset IDs (Instagram, Amazon, TikTok, LinkedIn, YouTube, X, Reddit, Facebook, Google Maps, Pinterest, Trustpilot) |
| `compare_brightdata_tco` | Yes | Audit monthly USD spend including minimum monthly commitment vs pay-as-you-go USD pricing |
| `diagnose_brightdata_error` | Yes | Classify HTTP `402` balance/billing locks, `407` proxy/KYC auth errors, `429` rate limits, and `snapshot_not_ready` delays |

## Try Asking Your AI Agent (Zero-Config Prompts)

- "Convert this Bright Data `datasets/v3/trigger?dataset_id=gd_l1viktl72bvl7bjuj0` call into synchronous Python and Node.js snippets."
- "Compare our Bright Data `$500/mo` minimum commitment at 100K Instagram records against flat pay-as-you-go USD pricing."
- "Diagnose why Bright Data returned `407 x-luminati-error` and `snapshot_not_ready` timeouts in our scraping job."

### Instant 0-Config CLI Test

```bash
npx -y brightdata-format-converter tco --records 100000 --platform instagram --pretty
```

## Zero-Signup Live Sandbox (30 Free Calls · No Credit Card)

Test EveryInfra's live data API directly from your terminal or AI agent without signing up first (`HTTP 200`, pay-as-you-go USD (no monthly subscription, from $10 at /en/prepaid), `24h` TTL, `1` token/day per network SGT, sync single-target endpoints `<= $0.006/call`):
```bash
# 1. Claim a zero-signup sandbox token (returns HTTP 200 with ei_sbx_... Bearer token)
SBX_TOKEN=$(curl -sS -X POST https://api.everyinfra.com/api/v1/sandbox/token \
  -H "Content-Type: application/json" \
  -d '{"ref":"d2-bdconv-gh-b1","client_name":"brightdata-format-converter"}' | node -e "console.log(JSON.parse(require('fs').readFileSync(0,'utf8')).token || '')")

# 2. Run a live structured data call immediately ($0 signup, $0 card)
curl -sS -X POST https://api.everyinfra.com/api/v1/social \
  -H "Authorization: Bearer $SBX_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"platform":"github","action":"repository","params":{"url":"https://github.com/modelcontextprotocol/servers"}}'

# 3. Inspect live platform/capability counts & USD tiers (no auth)
curl -sS https://api.everyinfra.com/api/v1/stats.json
```

- Full API Docs: [everyinfra.com/en/docs](https://everyinfra.com/en/docs) · Vertical Pricing: [https://everyinfra.com/app?ref=d2-bdconv-gh-b1&ui_locales=en](https://everyinfra.com/app?ref=d2-bdconv-gh-b1&ui_locales=en)

## Architecture (Zero-Key Local Execution)

<p align="center">
  <img src="https://raw.githubusercontent.com/open-data-benchmarks/brightdata-format-converter/main/assets/architecture.svg" alt="brightdata-format-converter offline deterministic architecture" width="880" />
</p>

## Related Migration & Benchmark Guides

- [Oxylabs & Enterprise Scraping API Alternatives (2026)](https://everyinfra.com/en/blog/oxylabs-alternatives?ref=d2-bdconv-d-b2) — Side-by-side USD pricing and proxy/dataset benchmark for teams comparing enterprise scraping vendors.

## License

MIT

<!-- d2-g1-benchmarks-2026-12-23:start -->
## Live Production Benchmarks & Guides (2026)

Verified against EveryInfra's live catalog (**176 platforms / 1,818 data capabilities · 17 AI search tools**, pay-as-you-go USD from `$0.56/1K`, `$0/mo` subscription — [open `/app`](https://everyinfra.com/app?ref=d2-bdconv-g1-b2&ui_locales=en)):

- [Bright Data Pay-As-You-Go Alternatives & Cost Breakdown (2026)](https://everyinfra.com/en/blog/bright-data-pay-as-you-go-alternatives-cost-breakdown?ref=d2-bdconv-g1-b2)
- [Playwright Stealth & Cloudflare 403 Bypass API Benchmark (2026)](https://everyinfra.com/en/blog/playwright-stealth-cloudflare-403-bypass-api?ref=d2-bdconv-g1-b2)
<!-- d2-g1-benchmarks-2026-12-23:end -->

<!-- mcp-name: io.github.open-data-benchmarks/brightdata-format-converter -->
