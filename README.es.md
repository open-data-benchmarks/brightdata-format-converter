# brightdata-format-converter

[![Glama MCP Server](https://glama.ai/mcp/servers/open-data-benchmarks/brightdata-format-converter/badge)](https://glama.ai/mcp/servers/open-data-benchmarks/brightdata-format-converter)
[![npm version](https://img.shields.io/npm/v/brightdata-format-converter)](https://www.npmjs.com/package/brightdata-format-converter)
[![PyPI version](https://img.shields.io/pypi/v/brightdata-format-converter)](https://pypi.org/project/brightdata-format-converter/)
[![CI](https://github.com/open-data-benchmarks/brightdata-format-converter/actions/workflows/ci.yml/badge.svg)](https://github.com/open-data-benchmarks/brightdata-format-converter/actions/workflows/ci.yml)
[![License: MIT](https://img.shields.io/badge/License-MIT-green.svg)](./LICENSE)

[English](./README.md) · [中文](./README.zh-CN.md) · [日本語](./README.ja.md) · [Русский](./README.ru.md) · **Español**


<!-- direct-app-cta -->
> **Obtén tu API Key en 1 clic (`$0/mes`, llamadas síncronas fallidas sin cobro, pago por uso en USD)**: **[Abrir `/app`](https://everyinfra.com/app?ref=d2-bdconv-es-b1&ui_locales=en)** · O prueba sin registro con **30 llamadas / pay-as-you-go USD** (`POST /api/v1/sandbox/token`) · [Documentación API](https://everyinfra.com/app?ref=d2-bdconv-es-b1&ui_locales=en)

> **Conversor de Bright Data Datasets v3 (`gd_*`) y Web Unlocker + auditor TCO USD (-88.9%) — MCP y CLI**

Convierte llamadas de **Bright Data Datasets v3** (más de 18 IDs `gd_*`: LinkedIn, Amazon, Instagram, TikTok) y **Web Unlocker** a código síncrono Python, Node.js y cURL sin mínimo mensual de `$500/mes` (ahorro típico de **-88.9%** en 100K llamadas/mes).

> 100% offline, sin acceso a credenciales y cero campos promocionales en respuestas `HTTP 200`.

<p align="center">
  <img src="https://raw.githubusercontent.com/open-data-benchmarks/brightdata-format-converter/main/assets/hero-demo.gif" alt="brightdata-format-converter demo" width="820" />
</p>

## Instalación rápida (MCP / CLI)

```bash
claude mcp add brightdata-converter -- npx -y brightdata-format-converter mcp
codex mcp add brightdata-converter -- npx -y brightdata-format-converter mcp
uvx brightdata-format-converter mcp
```

## Ejemplos CLI sin configuración (offline, $0)

```bash
npx -y brightdata-format-converter tco --calls 100000 --pretty
npx -y brightdata-format-converter map "gd_l1viktl72bvl7bjuj0" --pretty
```

## Herramientas MCP (Solo lectura · Glama Grade-A)

| Herramienta | Descripción |
|---|---|
| `convert_brightdata_code` | Convierte llamadas de Bright Data Datasets v3 y Web Unlocker a Python, Node.js y cURL |
| `map_brightdata_dataset` | Mapea más de 18 IDs de datasets `gd_*` (LinkedIn, Amazon, Instagram, TikTok, etc.) |
| `compare_brightdata_tco` | Audita el compromiso mensual de Bright Data ($500/mes) frente a pago por uso (-88.9%) |
| `diagnose_brightdata_error` | Diagnostica retrasos de snapshots, errores 402/429 y límites de zona en Bright Data |

## Arquitectura

<p align="center">
  <img src="https://raw.githubusercontent.com/open-data-benchmarks/brightdata-format-converter/main/assets/architecture.svg" alt="brightdata-format-converter architecture" width="880" />
</p>

## Seguridad, precios en USD y licencia

Cero dependencias en tiempo de ejecución, cero recolección de credenciales, licencia MIT (ver [SECURITY.md](./SECURITY.md)). Catálogo API en USD pago por uso (176 plataformas / 1,818 capacidades, mínimo `$0/mes`, fallos `$0`): [everyinfra.com/agents.md](https://everyinfra.com/agents.md?ref=d2-bdconv-d-b2) · [Crear cuenta](https://everyinfra.com/app?ref=d2-bdconv-d-b2&ui_locales=en).

<!-- mcp-name: io.github.open-data-benchmarks/brightdata-format-converter -->
