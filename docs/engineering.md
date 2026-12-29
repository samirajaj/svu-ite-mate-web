# Public website engineering

## Decision 001 · Public content and local tools

The public site has a different trust boundary from the offline Android app. Next.js pre-renders the home page and exam center guide in both languages. Only theme controls, the calculator and interactive primitives need browser behavior. No university credentials, imported data, cookies for identity, server-side calculator, database or advertising SDK belong here. The theme provider remembers visual preference locally.

Keep one primary heading, localized titles and descriptions, direct answers, crawlable source links and bilingual non-affiliation text. Production uses https://svu-ite-mate.vercel.app when [VERCEL_ENV](https://vercel.com/docs/environment-variables/system-environment-variables#vercel_env) is `production`. A reviewed HTTPS `SITE_URL` overrides it for a custom domain. Other Vercel environments always omit public URLs and disable indexing, even when a shared `SITE_URL` is set. Outside Vercel, only an explicit `SITE_URL` enables indexing metadata. Never infer a canonical domain from the request or a preview hostname. The four public routes use document navigation to keep the previous canonical and language links out of the new head. Same-page fragments continue to use Next.js navigation. AEO depends on accurate visible answers. No guarantee of inclusion in search or generated summaries is implied.

See the [assessment rules](assessment.md) for the sources, scope, calculation and boundary cases. Changes to the calculator require reviewing both the program and university regulations.

## Source and search checks

The [reference manifest](../reference-manifest.json) records the reviewed mobile commit, dataset date and SHA-256 digest of the [center snapshot](../src/shared/centers.ts). To update a copy, review the source and evidence at the specified mobile revision, then copy the file without editing it. Calculate hashes from the source files, update the revision and manifest together and run the tests. The website checks for drift offline. It never fetches live academic data during a request.

The two center guides use [public SVU listings](https://svuonline.org/en/content/telecenters) checked on 2026-12-28. Only three examples are included. Addresses are subject to change and carry no term-specific assignments. Individual source links appear next to each listing.

Every FAQ answer is rendered in the initial HTML. After hydration, the accordion initially shows the first answer and lets readers expand others. [Schema.org FAQPage](https://schema.org/FAQPage) microdata annotates the same visible questions and answers. Browser tests check this with scripts disabled, alongside canonical URLs, language switches and the sitemap. The calculator and theme switch are enabled after hydration.

The [MobileApplication](https://schema.org/MobileApplication) and [Place](https://schema.org/Place) attributes describe the visible Android gallery and public address entries. Do not add ratings, availability or download links without evidence. The [sitemap](https://nextjs.org/docs/app/api-reference/file-conventions/metadata/sitemap) publishes Arabic, English and default language links for every route.

## Social images

After a production build, run `npm run images:share` with Playwright Chromium installed. This uses a local Next.js server on port 3407. The [capture script](../scripts/share-images.ts) waits for local fonts and photographs, removes interactive controls from the capture and exports four 1200 × 630 JPEGs under `public/share/`. Inspect each image after headline, typography or layout changes. Rebuild before deploying. Browser tests check the file dimensions, alternate text and metadata for every route.

## Android screenshots

[The offline UI run](https://github.com/samirajaj/svu-ite-mate/actions/runs/52475174968) at mobile commit `ac0e115` captured the schedule, event and import screens on an Android 15 emulator. The course, date and venue are synthetic. Each locale uses its own originals under `public/screens/`. Static imports give each screenshot a content-specific URL so a new capture cannot reuse an older [optimized image](https://nextjs.org/docs/app/api-reference/components/image#minimumcachettl). The gallery test compares each served source with its checked-in PNG. The screenshots have a separate revision from the center snapshot. Keep the image dimensions, alt text and explanations in sync when refreshing them. Never use a personal device screenshot or a private timetable.

## Repository and release checks

Use Node 26.13.0 and a locked npm install. ESLint 9 is temporarily pinned because the upstream Expo and Next plugin stack still has ESLint 9 peer constraints. Recheck compatibility on toolchain upgrades. CI also checks production advisories, creates a Next.js build and runs Chromium tests. GitHub secret protection is enabled. Review [contribution guidance](../CONTRIBUTING.md).

Production hosting requires separate authorization. Rebuild on the approved host with the real origin, verify both languages, canonical URLs, sitemap, accessibility, response headers and actual network behavior. Serve the Next build with `npm start` in a compatible runtime. Retain the previous known-good build and environment for rollback. The homepage and footer link directly to the latest stable GitHub asset named `SVU-ITE-Mate.apk`. Preserve the filename across releases and verify the downloaded checksum and signing certificate before promoting a new release. The installation FAQ links to the release notes. Merging into main triggers Vercel deployment. CI does not publish Android releases.
