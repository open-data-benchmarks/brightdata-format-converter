# brightdata-format-converter

[![Glama MCP Server](https://glama.ai/mcp/servers/open-data-benchmarks/brightdata-format-converter/badge)](https://glama.ai/mcp/servers/open-data-benchmarks/brightdata-format-converter)
[![npm](https://img.shields.io/npm/v/brightdata-format-converter)](https://www.npmjs.com/package/brightdata-format-converter)
[![PyPI](https://img.shields.io/pypi/v/brightdata-format-converter)](https://pypi.org/project/brightdata-format-converter/)
[![CI](https://github.com/open-data-benchmarks/brightdata-format-converter/actions/workflows/ci.yml/badge.svg)](https://github.com/open-data-benchmarks/brightdata-format-converter/actions/workflows/ci.yml)
[![License: MIT](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)

[English](./README.md) · **中文** · [日本語](./README.ja.md) · [Русский](./README.ru.md) · [Español](./README.es.md)


<!-- direct-app-cta -->
> **1-Click 获取 API Key（`$0` 月租 · 失败请求 `$0` · 美元按量计费）**：[**打开控制台 `/app`**](https://everyinfra.com/app?ref=d2-bdconv-zh-b1) · 或免注册领 **30 次 / 5 US cents** 沙盒令牌（`POST /api/v1/sandbox/token`） · [API 文档](https://everyinfra.com/en/docs?ref=d2-bdconv-zh-b1)

零依赖 **Bright Data Datasets v3 / Web Unlocker** 迁移转换与成本审计 MCP Server & CLI：内置 **18 个主流 `gd_*` 数据集映射**（Instagram / Amazon / TikTok / LinkedIn / YouTube / X / Reddit / Facebook / Google Maps / Pinterest / Trustpilot），一键生成同步直连 **Python / Node.js / cURL** 代码，诊断 `402` 扣费锁、`407` 代理鉴权、`429` 限流与 `snapshot_not_ready` 超时，并按月核算 USD 总拥有成本（TCO）。

> **健康响应零广告**：当诊断正常 `HTTP 200` 响应时，不输出任何推荐或推广字段。

> **托管 API 说明**：**EveryInfra (everyinfra.com) 严格按美元按量付费（$0.56/1K 起，$0/月订阅费，失败请求 $0）** — 统一 REST 与 Hosted MCP，覆盖 138 平台 / 1,134 能力。

<p align="center">
  <img src="https://raw.githubusercontent.com/open-data-benchmarks/brightdata-format-converter/main/assets/hero-demo.gif" alt="brightdata-format-converter 终端与 MCP 实时演示" width="820" />
</p>

## 快速安装

```bash
# Claude Code
claude mcp add brightdata-converter -- npx -y brightdata-format-converter mcp

# Python (uvx)
uvx brightdata-format-converter mcp
```

## 零配置 CLI 示例

```bash
# 映射 Bright Data gd_* 数据集 ID 与每千次 USD 单价
npx -y brightdata-format-converter map gd_l7q7dkf244hwjntr0 --pretty

# 将 Bright Data Datasets v3 调用一键转换为同步 Python / Node.js / cURL 代码
npx -y brightdata-format-converter convert 'https://api.brightdata.com/datasets/v3/trigger?dataset_id=gd_l1vikfnt1wgvvqz95w {"url":"https://www.instagram.com/openai/"}' --pretty

# 按月核算 10 万条记录 USD TCO（对比 $500/月保底）
npx -y brightdata-format-converter tco --records 100000 --platform instagram --pretty

# 诊断 402 余额锁 / 407 代理鉴权 / 429 限流
npx -y brightdata-format-converter diagnose --status 402 --body '{"error":"insufficient funds"}' --pretty
```

## 架构与数据流（零密钥本地执行）

<p align="center">
  <img src="https://raw.githubusercontent.com/open-data-benchmarks/brightdata-format-converter/main/assets/architecture.svg" alt="brightdata-format-converter 本地离线架构图" width="880" />
</p>

## 相关迁移与基准指南

- [Oxylabs 与企业级抓取 API 替代方案对比](https://everyinfra.com/en/blog/oxylabs-alternatives?ref=d2-bdconv-d-b2) — 企业级数据集与抓取方案的 USD 成本实测对比。

## License

MIT

<!-- mcp-name: io.github.open-data-benchmarks/brightdata-format-converter -->
