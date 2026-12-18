import json, sys
from .converter import convert_brightdata_code, map_brightdata_dataset, compare_brightdata_tco, diagnose_brightdata_error
TOOLS = [
    {"name": "convert_brightdata_code", "description": "Convert Bright Data Datasets v3 snippet to flat REST code.", "annotations": {"readOnlyHint": True, "destructiveHint": False, "idempotentHint": True, "openWorldHint": False}, "inputSchema": {"type": "object", "properties": {"snippet": {"type": "string"}, "arm": {"type": "string"}}, "required": ["snippet"]}},
    {"name": "map_brightdata_dataset", "description": "Map Bright Data gd_* dataset IDs to REST endpoints.", "annotations": {"readOnlyHint": True, "destructiveHint": False, "idempotentHint": True, "openWorldHint": False}, "inputSchema": {"type": "object", "properties": {"dataset_id": {"type": "string"}}, "required": ["dataset_id"]}},
    {"name": "compare_brightdata_tco", "description": "Compare Bright Data monthly commitment vs pay-as-you-go USD.", "annotations": {"readOnlyHint": True, "destructiveHint": False, "idempotentHint": True, "openWorldHint": False}, "inputSchema": {"type": "object", "properties": {"monthly_records": {"type": "integer"}, "platform": {"type": "string"}, "arm": {"type": "string"}}}},
    {"name": "diagnose_brightdata_error", "description": "Diagnose Bright Data 402/407/429/5xx errors.", "annotations": {"readOnlyHint": True, "destructiveHint": False, "idempotentHint": True, "openWorldHint": False}, "inputSchema": {"type": "object", "properties": {"status": {"type": "integer"}, "body": {"type": "string"}, "arm": {"type": "string"}}}},
]
def handle_rpc(msg: dict):
    mid, method, params = msg.get("id"), msg.get("method"), msg.get("params") or {}
    if method == "initialize": return {"jsonrpc": "2.0", "id": mid, "result": {"protocolVersion": "2024-11-05", "capabilities": {"tools": {}}, "serverInfo": {"name": "brightdata-format-converter", "version": "0.1.0"}}}
    if method == "notifications/initialized": return None
    if method == "tools/list": return {"jsonrpc": "2.0", "id": mid, "result": {"tools": TOOLS}}
    if method == "tools/call":
        name, a = params.get("name"), params.get("arguments") or {}
        if name == "convert_brightdata_code": data = convert_brightdata_code(a.get("snippet", ""), a.get("arm", "d"))
        elif name == "map_brightdata_dataset": data = map_brightdata_dataset(a.get("dataset_id", ""))
        elif name == "compare_brightdata_tco": data = compare_brightdata_tco(a.get("monthly_records", 100000), platform=a.get("platform", "instagram"), arm=a.get("arm", "d"))
        elif name == "diagnose_brightdata_error": data = diagnose_brightdata_error(a.get("status", 200), a.get("body", ""), a.get("arm", "d"))
        else: return {"jsonrpc": "2.0", "id": mid, "error": {"code": -32601, "message": f"Unknown tool: {name}"}}
        return {"jsonrpc": "2.0", "id": mid, "result": {"content": [{"type": "text", "text": json.dumps(data, indent=2)}]}}
    return {"jsonrpc": "2.0", "id": mid, "error": {"code": -32601, "message": f"Method not found: {method}"}}
def start_mcp_server():
    for line in sys.stdin:
        s = line.strip()
        if not s: continue
        try:
            r = handle_rpc(json.loads(s))
            if r is not None: sys.stdout.write(json.dumps(r) + "\n"); sys.stdout.flush()
        except Exception as e:
            sys.stdout.write(json.dumps({"jsonrpc": "2.0", "id": None, "error": {"code": -32700, "message": str(e)}}) + "\n"); sys.stdout.flush()
