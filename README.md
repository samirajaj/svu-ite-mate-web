# SVU ITE Mate Web

[![Quality](https://github.com/samirajaj/svu-ite-mate-web/actions/workflows/quality.yml/badge.svg)](https://github.com/samirajaj/svu-ite-mate-web/actions/workflows/quality.yml)
[![License](https://img.shields.io/badge/license-MIT-005a82)](LICENSE)

Public Arabic and English pages for [SVU ITE Mate](https://github.com/samirajaj/svu-ite-mate), an independent academic companion for Syrian Virtual University ITE students. No university affiliation or endorsement.

[Website](https://svu-ite-mate.vercel.app) · [Latest Android APK](https://github.com/samirajaj/svu-ite-mate/releases/latest/download/SVU-ITE-Mate.apk) · [@samirajaj](https://github.com/samirajaj)

![Arabic home page](docs/arabic-home.png)

[English homepage](docs/english-home.png) · [Share images](public/share) · [Brand assets](public/brand)

## What works

- Pre-rendered Arabic RTL and English LTR pages with [local fonts and university artwork](docs/visual-identity.md), keyboard navigation and a light default theme. Visitors can select dark mode or follow their device.
- A local [exam target calculator](docs/assessment.md) with editable weights, Arabic and Latin digits and separate minimum marks. The website never saves or sends entered marks.
- A public exam center guide in [Arabic](https://svu-ite-mate.vercel.app/ar/centers) and [English](https://svu-ite-mate.vercel.app/en/centers) with three addresses and official links. No student information is required.
- Server-rendered student answers, reciprocal language links and localized social images.

Explore the Android [schedule](public/screens/schedule-ar.png), [event editor](public/screens/event-en.png) and [import](public/screens/import-en.png) screens. The [Android 15 emulator run](https://github.com/samirajaj/svu-ite-mate/actions/runs/52475174968) uses fictional data. Compare the download with the SHA-256 checksum on the [latest release](https://github.com/samirajaj/svu-ite-mate/releases/latest).

## Development

Use Node.js 26.13.0 and npm. Clone this repository, then run the following.

```sh
npm ci
npm run dev
```

Open [Arabic](http://localhost:3000/ar) or [English](http://localhost:3000/en). The root redirects to Arabic. Local builds omit public URLs and request no indexing unless you set `SITE_URL`. Use the example origin below only for verification.

## Verification

```sh
npm run check
npx playwright install chromium
SITE_URL=https://preview.example.org npm run build
npm run test:e2e
```

In PowerShell set `$env:SITE_URL = "https://preview.example.org"` before `npm run build`. Set `PLAYWRIGHT_CHROME` to an installed Chrome executable to use it instead of bundled Chromium. Browser tests start a production server on port 3407. They cover both directions, seven viewport widths, keyboard-accessible controls, theme changes, grade estimates and automated accessibility checks. Manual screen reader testing remains necessary.

## Deployment

The public site uses [Vercel](https://svu-ite-mate.vercel.app/ar). Production builds emit canonical URLs and a four-page sitemap. Vercel previews stay out of the sitemap and carry `noindex`. For another domain, configure `SITE_URL` with its public HTTPS origin and rebuild.

## Architecture

Next.js App Router renders locale pages and metadata at build time. shadcn/ui primitives use Radix and Tailwind utilities with one [global stylesheet](src/app/global.css). The [reference manifest](reference-manifest.json) pins the center snapshot to a reviewed commit in the mobile repository. See [implementation and release notes](docs/engineering.md).

[Contributing](CONTRIBUTING.md) · [Support](SUPPORT.md) · [Security](SECURITY.md) · [Changelog](CHANGELOG.md) · [MIT](LICENSE)

Maintained by [Samir Ajaj](https://github.com/samirajaj).
