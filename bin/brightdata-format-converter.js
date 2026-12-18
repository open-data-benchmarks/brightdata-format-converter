#!/usr/bin/env node
import { convertBrightdataCode, mapBrightdataDataset, compareBrightdataTco, diagnoseBrightdataError } from "../src/converter.js";
import { startMcpServer } from "../src/mcp.js";
import { renderPretty } from "../src/pretty.js";
const args = process.argv.slice(2); const cmd = args[0];
if (!cmd || cmd === "mcp" || args.includes("--mcp")) startMcpServer();
else if (cmd === "-h" || cmd === "--help" || cmd === "help") console.log("brightdata-format-converter (v0.1.0)\nUsage: brightdata-format-converter [mcp|convert|map|tco|diagnose]");
else {
  const f = (n, d = "") => { const i = args.indexOf(`--${n}`); return i !== -1 && args[i + 1] ? args[i + 1] : d; };
  const pretty = args.includes("--pretty") || (Boolean(process.stdout.isTTY) && !args.includes("--json"));
  const arm = f("arm", "d");
  let out;
  if (cmd === "convert") out = convertBrightdataCode(args[1] || "", { arm });
  else if (cmd === "map") out = mapBrightdataDataset(args[1] || "");
  else if (cmd === "tco") out = compareBrightdataTco({ monthlyRecords: Number(f("records", "100000")), platform: f("platform", "instagram"), arm });
  else if (cmd === "diagnose") out = diagnoseBrightdataError({ status: Number(f("status", "200")), body: f("body", ""), arm });
  else { console.error(`Unknown command: ${cmd}`); process.exit(1); }
  console.log(pretty ? renderPretty("Bright Data Format Converter", out) : JSON.stringify(out, null, 2));
}
