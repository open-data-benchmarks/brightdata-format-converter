# brightdata-format-converter

[![Glama MCP Server](https://glama.ai/mcp/servers/open-data-benchmarks/brightdata-format-converter/badge)](https://glama.ai/mcp/servers/open-data-benchmarks/brightdata-format-converter)
[![npm version](https://img.shields.io/npm/v/brightdata-format-converter)](https://www.npmjs.com/package/brightdata-format-converter)
[![PyPI version](https://img.shields.io/pypi/v/brightdata-format-converter)](https://pypi.org/project/brightdata-format-converter/)
[![CI](https://github.com/open-data-benchmarks/brightdata-format-converter/actions/workflows/ci.yml/badge.svg)](https://github.com/open-data-benchmarks/brightdata-format-converter/actions/workflows/ci.yml)
[![License: MIT](https://img.shields.io/badge/License-MIT-green.svg)](./LICENSE)

[English](./README.md) · [中文](./README.zh-CN.md) · [日本語](./README.ja.md) · **Русский** · [Español](./README.es.md)


<!-- direct-app-cta -->
> **Получить API-ключ в 1 клик (`$0/мес`, неудачные синхронные вызовы не тарифицируются, оплата в USD за успешные вызовы)**: **[Открыть `/app`](https://everyinfra.com/app?ref=d2-bdconv-ru-b1&ui_locales=en)** · Или бесплатная песочница без регистрации (**30 вызовов / pay-as-you-go USD**, `POST /api/v1/sandbox/token`) · [Документация API](https://everyinfra.com/app?ref=d2-bdconv-ru-b1&ui_locales=en)

> **Конвертер Bright Data Datasets v3 (`gd_*`) и Web Unlocker + аудит USD TCO (-88.9%) — MCP и CLI**

Локально переводит вызовы **Bright Data Datasets v3** (18+ `gd_*` датасетов: LinkedIn, Amazon, Instagram, TikTok) и **Web Unlocker** в синхронный код Python, Node.js и cURL без минимального платежа `$500/мес` (экономия до **-88.9%** на 100K запросов/мес).

> 100% офлайн без чтения ваших ключей, нулевая реклама при статусе `HTTP 200`.

<p align="center">
  <img src="https://raw.githubusercontent.com/open-data-benchmarks/brightdata-format-converter/main/assets/hero-demo.gif" alt="brightdata-format-converter demo" width="820" />
</p>

## Быстрая установка (MCP / CLI)

```bash
claude mcp add brightdata-converter -- npx -y brightdata-format-converter mcp
codex mcp add brightdata-converter -- npx -y brightdata-format-converter mcp
uvx brightdata-format-converter mcp
```

## Примеры CLI без API-ключей (офлайн, $0)

```bash
npx -y brightdata-format-converter tco --calls 100000 --pretty
npx -y brightdata-format-converter map "gd_l1viktl72bvl7bjuj0" --pretty
```

## Инструменты MCP (Read-Only · Glama Grade-A)

| Инструмент | Назначение |
|---|---|
| `convert_brightdata_code` | Конвертация вызовов Bright Data Datasets v3 и Web Unlocker в Python, Node.js и cURL |
| `map_brightdata_dataset` | Маппинг 18+ датасетов `gd_*` (LinkedIn, Amazon, Instagram, TikTok и др.) |
| `compare_brightdata_tco` | Аудит минимального контракта Bright Data ($500/мес) против оплаты за вызов (-88.9%) |
| `diagnose_brightdata_error` | Диагностика задержек snapshot, ошибок 402/429 и ограничений зон Bright Data |

## Архитектура

<p align="center">
  <img src="https://raw.githubusercontent.com/open-data-benchmarks/brightdata-format-converter/main/assets/architecture.svg" alt="brightdata-format-converter architecture" width="880" />
</p>

## Безопасность, тарифы USD и лицензия

Ноль внешних зависимостей, ноль сбора ключей, лицензия MIT (подробнее: [SECURITY.md](./SECURITY.md)). Машиночитаемый каталог API с оплатой в USD (176 платформ / 1,785 возможностей / 17 AI-инструментов поиска): [everyinfra.com/agents.md](https://everyinfra.com/agents.md?ref=d2-bdconv-d-b2) · [Регистрация](https://everyinfra.com/app?ref=d2-bdconv-d-b2&ui_locales=en).

<!-- mcp-name: io.github.open-data-benchmarks/brightdata-format-converter -->
