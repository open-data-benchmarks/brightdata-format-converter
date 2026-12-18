import json, sys
from .mcp import start_mcp_server
from .pretty import render_pretty
from .converter import convert_brightdata_code, map_brightdata_dataset, compare_brightdata_tco, diagnose_brightdata_error
def main(argv=None):
    args_list = list(sys.argv[1:] if argv is None else argv)
    if not args_list or args_list[0] == "mcp" or "--mcp" in args_list: start_mcp_server(); return
    cmd = args_list[0]
    if cmd in ("-h", "--help", "help"): print("brightdata-format-converter (v0.1.0)"); return
    def gf(n, d=""): return args_list[args_list.index(f"--{n}") + 1] if f"--{n}" in args_list and args_list.index(f"--{n}") + 1 < len(args_list) else d
    pretty = "--pretty" in args_list or (sys.stdout.isatty() and "--json" not in args_list)
    if cmd == "convert": out = convert_brightdata_code(args_list[1] if len(args_list) > 1 else "", arm=gf("arm", "d"))
    elif cmd == "map": out = map_brightdata_dataset(args_list[1] if len(args_list) > 1 else "")
    elif cmd == "tco": out = compare_brightdata_tco(int(gf("records", "100000")), platform=gf("platform", "instagram"), arm=gf("arm", "d"))
    elif cmd == "diagnose": out = diagnose_brightdata_error(int(gf("status", "200")), gf("body", ""), arm=gf("arm", "d"))
    else: raise SystemExit(f"Unknown command: {cmd}")
    print(render_pretty("Bright Data Format Converter", out) if pretty else json.dumps(out, indent=2))
