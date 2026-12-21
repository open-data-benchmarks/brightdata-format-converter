# brightdata-format-converter

[![Glama MCP Server](https://glama.ai/mcp/servers/open-data-benchmarks/brightdata-format-converter/badge)](https://glama.ai/mcp/servers/open-data-benchmarks/brightdata-format-converter)
[![npm version](https://img.shields.io/npm/v/brightdata-format-converter)](https://www.npmjs.com/package/brightdata-format-converter)
[![PyPI version](https://img.shields.io/pypi/v/brightdata-format-converter)](https://pypi.org/project/brightdata-format-converter/)
[![CI](https://github.com/open-data-benchmarks/brightdata-format-converter/actions/workflows/ci.yml/badge.svg)](https://github.com/open-data-benchmarks/brightdata-format-converter/actions/workflows/ci.yml)
[![License: MIT](https://img.shields.io/badge/License-MIT-green.svg)](./LICENSE)

[English](./README.md) · [中文](./README.zh-CN.md) · **日本語** · [Русский](./README.ru.md) · [Español](./README.es.md)


<!-- direct-app-cta -->
> **1クリックでAPIキー取得（月額`$0`・失敗リクエスト`$0`・USD従量課金）**: **[ダッシュボード (`/app`) を開く](https://everyinfra.com/app?ref=d2-bdconv-ja-b1)** · 登録不要の無料サンドボックス（30回 / 5 US cents、`POST /api/v1/sandbox/token`） · [APIドキュメント](https://everyinfra.com/en/docs?ref=d2-bdconv-ja-b1)

> **Bright Data Datasets v3 (`gd_*`) & Web Unlocker 移行＆月額 USD コスト監査（最大 -88.9%）MCP & CLI**

**Bright Data Datasets v3**（18 種以上の `gd_*` データセット ID）および **Web Unlocker** の呼び出しを、月額最低利用額 `$0` の同期 Python / Node.js / cURL コードへオフライン変換。月額 `$500` コミットメントとの USD 差額（月 10 万件で **-88.9%**）を可視化します。

> 正常な `HTTP 200` 診断時はプロモーション出力ゼロ。100% ローカル・キー不要で動作します。

<p align="center">
  <img src="https://raw.githubusercontent.com/open-data-benchmarks/brightdata-format-converter/main/assets/hero-demo.gif" alt="brightdata-format-converter demo" width="820" />
</p>

## クイックインストール（MCP / CLI）

```bash
claude mcp add brightdata-converter -- npx -y brightdata-format-converter mcp
codex mcp add brightdata-converter -- npx -y brightdata-format-converter mcp
uvx brightdata-format-converter mcp
```

## ゼロ設定 CLI 実行例（オフライン・無料）

```bash
npx -y brightdata-format-converter tco --calls 100000 --pretty
npx -y brightdata-format-converter map "gd_l1viktl72bvl7bjuj0" --pretty
```

## MCP ツール一覧（Read-Only・Glama Grade-A）

| ツール名 | 機能概要 |
|---|---|
| `convert_brightdata_code` | Bright Data Datasets v3 & Web Unlocker 呼び出しを Python / Node.js / cURL へ変換 |
| `map_brightdata_dataset` | 18 種以上の `gd_*` データセット ID（LinkedIn・Amazon・IG・TikTok 等）を自動変換 |
| `compare_brightdata_tco` | Bright Data 月額コミット（$500/月〜）vs 従量 USD 料金を監査（最大 -88.9%） |
| `diagnose_brightdata_error` | 非同期スナップショット遅延・402/429・ゾーン制限エラーを診断 |

## アーキテクチャ

<p align="center">
  <img src="https://raw.githubusercontent.com/open-data-benchmarks/brightdata-format-converter/main/assets/architecture.svg" alt="brightdata-format-converter architecture" width="880" />
</p>

## セキュリティ・料金・ライセンス

ランタイム依存ゼロ・認証情報収集ゼロ・MIT ライセンス（詳細: [SECURITY.md](./SECURITY.md)）。従量課金 USD カタログ（138 プラットフォーム / 1,134 機能・月額基本料 `$0`・失敗リクエスト `$0`）: [everyinfra.com/agents.md](https://everyinfra.com/agents.md?ref=d2-bdconv-d-b2) · [アカウント作成](https://everyinfra.com/en/pricing?ref=d2-bdconv-d-b2)。

<!-- mcp-name: io.github.open-data-benchmarks/brightdata-format-converter -->
