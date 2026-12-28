# Public website engineering

## Decision 001 · Public content and local tools

The public site has a different trust boundary from the offline Android app. Next.js pre-renders the home page and exam center guide in both languages. Only theme controls, the converter and interactive primitives need browser behavior. No university credentials, imported data, cookies for identity, server-side calculator, database or advertising SDK belong here. The theme provider remembers visual preference locally.

Keep one primary heading, localized titles and descriptions, direct answers, crawlable source links and bilingual non-affiliation text. Set a reviewed `SITE_URL` to enable canonical links, reciprocal language alternates, Open Graph URLs, robots and sitemap output. AEO depends on accurate visible answers. No guarantee of inclusion in search or generated summaries is implied.

The [S24 notice](https://svuonline.org/ar/news/7835) was reviewed on 2026-12-28. It demonstrates Syrian time for that term and program group. The converter explicitly asks the student to verify their term's announcement. A timezone database can change, particularly for future dates. Recheck against the current university notice.

## Shared time conversion

The source and tests in `src/shared/time.ts` and `tests/time.test.ts` constitute contract 1.0.0. Copy changes together from the [mobile source](https://github.com/samirajaj/svu-ite-mate/tree/main/src/shared) in a reviewed change, compare both files, record the reviewed commit and run both suites. The resolver uses the runtime timezone database and rejects invalid dates, missing years and ambiguous local times. No network lookup occurs. The input format currently supports 2000–2099.

## Source and search checks

The [reference manifest](../reference-manifest.json) records the reviewed mobile commit, dataset date and SHA-256 hashes of the clock, fixtures and [center snapshot](../src/shared/centers.ts). To update a copy, review the source and evidence at the specified mobile revision, then copy the file without editing it. Calculate hashes from the source files, update the revision and manifest together and run the tests. The website checks for drift offline. It never fetches live academic data during a request.

The two center guides use [public SVU listings](https://svuonline.org/en/content/telecenters) checked on 2026-12-28. Only three examples are included. Addresses are subject to change and carry no term-specific assignments. Individual source links appear next to each listing.

Every FAQ answer is rendered in the initial HTML. [Schema.org FAQPage](https://schema.org/FAQPage) microdata annotates the same visible questions and answers. Browser tests check this with scripts disabled, alongside canonical URLs, language switches and the sitemap. The converter and theme switch are enabled after hydration.

## Android screenshots

[The offline UI run](https://github.com/samirajaj/svu-ite-mate/actions/runs/52343444777) at mobile commit `5028ed7` captured both screens on an Android 15 emulator. The course, date and venue are synthetic. Each locale uses its own originals under `public/screens/`. The screenshots have a separate revision from the clock and center references. Keep the image dimensions, alt text and explanations in sync when refreshing them. Never use a personal device screenshot or a private timetable.

## Repository and release checks

Use Node 26.13.0 and a locked npm install. ESLint 9 is temporarily pinned because the upstream Expo and Next plugin stack still has ESLint 9 peer constraints. Recheck compatibility on toolchain upgrades. CI also checks production advisories, creates a Next.js build and runs Chromium tests. GitHub secret protection is enabled. Review [contribution guidance](../CONTRIBUTING.md).

Production hosting requires separate authorization. Rebuild on the approved host with the real origin, verify both languages, canonical URLs, sitemap, accessibility, response headers and actual network behavior. Serve the Next build with `npm start` in a compatible runtime. Retain the previous known-good build and environment for rollback. Add a download only after independent checksum, signer and release verification. No workflow deploys or publishes a release.
