# SVU ITE Mate Web

[![Quality](https://github.com/samirajaj/svu-ite-mate-web/actions/workflows/quality.yml/badge.svg)](https://github.com/samirajaj/svu-ite-mate-web/actions/workflows/quality.yml)
[![License](https://img.shields.io/badge/license-MIT-005a82)](LICENSE)

Public Arabic and English pages for [SVU ITE Mate](https://github.com/samirajaj/svu-ite-mate), an independent academic companion for Syrian Virtual University ITE students. No university affiliation or endorsement.

![Arabic home page with a local time converter](docs/arabic-home.png)

[English homepage](docs/english-home.png) · [Share images](public/share) · [Brand assets](public/brand)

## What works

- Pre-rendered Arabic RTL and English LTR pages with [local fonts and university artwork](docs/visual-identity.md), keyboard navigation and a light default theme. Visitors can select dark mode or follow their device.
- A browser-only converter from confirmed Syrian exam time to the visitor's device zone. The input stays in component memory. No student dashboard, authentication, storage of dates or analytics.
- A public exam center guide in [Arabic](http://localhost:3000/ar/centers) and [English](http://localhost:3000/en/centers) with three addresses and official links. No student information is required.
- Five server-rendered answers with structured data, including the official S24 example. The two guides have localized social images and reciprocal language links. Always verify the source zone first. The website cannot confirm an individual appointment.

The Android app is under development. The site has no production deployment or verified download. The [schedule](public/screens/schedule-ar.png) and [import](public/screens/import-en.png) screenshots come from a clean [Android 15 emulator run](https://github.com/samirajaj/svu-ite-mate/actions/runs/52469536473) with fictional data. Installation instructions and version links are reserved for a verified release.

## Development

Use Node.js 26.13.0 and npm. Clone this repository, then run the following.

```sh
npm ci
npm run dev
```

Open [Arabic](http://localhost:3000/ar) or [English](http://localhost:3000/en). The root redirects to Arabic. Set `SITE_URL` to the approved HTTPS origin **before** building a public deployment. Without it the site requests no indexing and omits public canonical URLs. Do not use the CI example origin in production.

## Verification

```sh
npm run check
npx playwright install chromium
SITE_URL=https://preview.example.org npm run build
npm run test:e2e
```

In PowerShell set `$env:SITE_URL = "https://preview.example.org"` before `npm run build`. Set `PLAYWRIGHT_CHROME` to an installed Chrome executable to use it instead of bundled Chromium. Browser tests start a production server on port 3407. They cover both directions, seven viewport widths, keyboard-accessible controls, theme changes, time conversion and automated accessibility checks. Manual screen reader testing remains necessary.

## Architecture

Next.js App Router renders locale pages and metadata at build time. shadcn/ui primitives use Radix and Tailwind utilities with one [global stylesheet](src/app/global.css). The [reference manifest](reference-manifest.json) pins the shared time resolver, fixtures and center snapshot to a reviewed commit in the mobile repository. See [implementation and release notes](docs/engineering.md).

[Contributing](CONTRIBUTING.md) · [Support](SUPPORT.md) · [Security](SECURITY.md) · [Changelog](CHANGELOG.md) · [MIT](LICENSE)

Maintained by [Samir Ajaj](https://github.com/samirajaj).
