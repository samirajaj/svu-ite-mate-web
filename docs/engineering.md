# Public website engineering

## Decision 001 · Public content and local tools

The public site has a different trust boundary from the offline Android app. Next.js pre-renders the two locale routes. Only theme controls, the converter and interactive primitives need browser behavior. No university credentials, imported data, cookies for identity, server-side calculator, database or advertising SDK belong here. The theme provider remembers visual preference locally.

Keep one primary heading, localized titles and descriptions, direct answers, crawlable source links and bilingual non-affiliation text. Set a reviewed `SITE_URL` to enable canonical links, reciprocal language alternates, Open Graph URLs, robots and sitemap output. AEO depends on accurate visible answers. No guarantee of inclusion in search or generated summaries is implied.

The [S24 notice](https://svuonline.org/ar/news/7835) was reviewed on 2026-12-28. It demonstrates Syrian time for that term and program group. The converter explicitly asks the student to verify their term's announcement. A timezone database can change, particularly for future dates. Recheck against the current university notice.

## Shared time conversion

The source and tests in `src/shared/time.ts` and `tests/time.test.ts` constitute contract 1.0.0. Copy changes together from the [mobile source](https://github.com/samirajaj/svu-ite-mate/tree/main/src/shared) in a reviewed change, compare both files, record the reviewed commit and run both suites. The resolver uses the runtime timezone database and rejects invalid dates, missing years and ambiguous local times. No network lookup occurs. The input format currently supports 2000–2099.

## Repository and release checks

Use Node 26.13.0 and a locked npm install. ESLint 9 is temporarily pinned because the upstream Expo and Next plugin stack still has ESLint 9 peer constraints. Recheck compatibility on toolchain upgrades. CI also checks production advisories, creates a Next.js build and runs Chromium tests. GitHub secret protection is enabled. Review [contribution guidance](../CONTRIBUTING.md).

Production hosting requires separate authorization. Rebuild on the approved host with the real origin, verify both languages, canonical URLs, sitemap, accessibility, response headers and actual network behavior. Serve the Next build with `npm start` in a compatible runtime. Retain the previous known-good build and environment for rollback. Add a download only after independent checksum, signer and release verification. No workflow deploys or publishes a release.
