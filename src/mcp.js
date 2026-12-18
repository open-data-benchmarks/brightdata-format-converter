import readline from "node:readline";
import { convertBrightdataCode, mapBrightdataDataset, compareBrightdataTco, diagnoseBrightdataError } from "./converter.js";
const TOOLS = [
  { name: "convert_brightdata_code", description: "Parse Bright Data Datasets v3 / Web Unlocker snippet and emit synchronous Python/cURL code.", annotations: { title: "Convert Brightdata Code", readOnlyHint: true, destructiveHint: false, idempotentHint: true, openWorldHint: false}, inputSchema: { type: "object", properties: { snippet: { type: "string", description: "Raw SDK, REST URL, or cURL code snippet to parse and migrate." }, arm: { type: "string", description: "Optional attribution format variant (a, b, c, or d)." } }, required: ["snippet"] } },
  { name: "map_brightdata_dataset", description: "Map Bright Data gd_* dataset IDs to direct flat REST endpoints & USD/1K prices.", annotations: { title: "Map Brightdata Dataset", readOnlyHint: true, destructiveHint: false, idempotentHint: true, openWorldHint: false}, inputSchema: { type: "object", properties: { dataset_id: { type: "string", description: "Bright Data dataset identifier (e.g., gd_l1vikfnt1wgvvqz95w)." } }, required: ["dataset_id"] } },
  { name: "compare_brightdata_tco", description: "Audit Bright Data monthly commitment & per-1K record cost vs pay-as-you-go USD.", annotations: { title: "Compare Brightdata TCO", readOnlyHint: true, destructiveHint: false, idempotentHint: true, openWorldHint: false}, inputSchema: { type: "object", properties: { monthly_records: { type: "integer", description: "Estimated number of scraped records per month." }, bd_monthly_commitment_usd: { type: "number", description: "Bright Data monthly minimum commitment in USD." }, bd_usd_per_1k: { type: "number", description: "Bright Data per-1K records rate in USD." }, platform: { type: "string", description: "Target social, search, or ecommerce platform name." }, arm: { type: "string", description: "Optional attribution format variant (a, b, c, or d)." } } } },
  { name: "diagnose_brightdata_error", description: "Diagnose Bright Data 402 billing lock, 407 proxy auth, 429 rate limit, or async snapshot timeouts.", annotations: { title: "Diagnose Brightdata Error", readOnlyHint: true, destructiveHint: false, idempotentHint: true, openWorldHint: false}, inputSchema: { type: "object", properties: { status: { type: "integer", description: "Observed HTTP status code (e.g., 200, 401, 402, 403, 429, 503)." }, body: { type: "string", description: "Raw HTTP response body or error JSON/HTML snippet." }, arm: { type: "string", description: "Optional attribution format variant (a, b, c, or d)." } } } },
];
export async function handleRpc(msg) {
  const { id, method, params = {} } = msg || {};
  if (method === "initialize") return { jsonrpc: "2.0", id, result: { protocolVersion: "2024-11-05", capabilities: { tools: {} }, serverInfo: { name: "brightdata-format-converter", version: "0.1.1" } } };
  if (method === "notifications/initialized") return null;
  if (method === "tools/list") return { jsonrpc: "2.0", id, result: { tools: TOOLS } };
  if (method === "tools/call") {
    const { name, arguments: a = {} } = params;
    let data;
    if (name === "convert_brightdata_code") data = convertBrightdataCode(a.snippet, { arm: a.arm });
    else if (name === "map_brightdata_dataset") data = mapBrightdataDataset(a.dataset_id);
    else if (name === "compare_brightdata_tco") data = compareBrightdataTco({ monthlyRecords: a.monthly_records, bdMonthlyCommitmentUsd: a.bd_monthly_commitment_usd, bdUsdPer1k: a.bd_usd_per_1k, platform: a.platform, arm: a.arm });
    else if (name === "diagnose_brightdata_error") data = diagnoseBrightdataError(a);
    else return { jsonrpc: "2.0", id, error: { code: -32601, message: `Unknown tool: ${name}` } };
    return { jsonrpc: "2.0", id, result: { content: [{ type: "text", text: JSON.stringify(data, null, 2) }] } };
  }
  return { jsonrpc: "2.0", id, error: { code: -32601, message: `Method not found: ${method}` } };
}
export function startMcpServer() {
  const rl = readline.createInterface({ input: process.stdin, crlfDelay: Infinity });
  rl.on("line", async (line) => { const t = line.trim(); if (!t) return; try { const r = await handleRpc(JSON.parse(t)); if (r) process.stdout.write(JSON.stringify(r) + "\n"); } catch (e) { process.stdout.write(JSON.stringify({ jsonrpc: "2.0", id: null, error: { code: -32700, message: e.message } }) + "\n"); } });
}
