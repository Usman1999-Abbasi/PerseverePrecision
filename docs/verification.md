# Verification

Build the production application before running the browser suite:

```sh
npm run typecheck
npm run build
npm run test:e2e
```

  `next start` at `http://127.0.0.1:3000`. To test a running server, set `PLAYWRIGHT_BASE_URL` to its origin. The suite uses the installed Google Chrome browser at desktop and mobile sizes. A separate server at port 3001 exposes the configured form state to browser tests. Its webhook points to an unused local port and the browser intercepts submissions, so these tests do not send an inquiry. The HTML report is written to `playwright-report/`; failure screenshots and traces are written to `test-results/`.

For an environment without Google Chrome, run `npx playwright install chromium`, then `PLAYWRIGHT_BROWSER_CHANNEL=chromium npm run test:e2e`.

The checks cover:

- Rendering, unique page metadata, canonical destinations, and horizontal overflow on all six routes.
- HRMS destination and CPMS private-preview positioning.
- Sitemap and robots output.
- Product workflows, accessible menu operation, and contact validation.
- Reduced-motion behavior and automated axe accessibility checks on all six pages.

Automated axe checks cover detectable issues; they do not establish full WCAG conformance. Keyboard, touch, visual hierarchy, and responsive presentation also require browser inspection. Core Web Vitals and Lighthouse scores must be measured independently before reporting them.

## AWS palette update — 9 November 2026

- `npm run typecheck`: passed.
- `npm run build`: passed; all 13 Next.js entries generated.
- `PLAYWRIGHT_BASE_URL=http://127.0.0.1:3002 npm run test:e2e -- --workers=2`: **29 passed, 10 intentionally skipped, 0 failed** in 55.1 seconds, against the production build. The skipped cases avoid repeating viewport-independent checks and desktop/mobile-specific interactions.
- All six routes passed automated axe checks for the configured WCAG A/AA tags, metadata and overflow checks. Screenshots of all six pages and the footer were inspected at desktop and mobile sizes.
- The homepage gradient uses the researched AWS 12-second `ease` pan. Browser checks verified actual movement, keyboard pause/resume, stable paused position, reduced-motion behavior, preserved user pause preference, and space between the pause button and hero copy.
- Low-contrast small text on tinted surfaces uses body ink; object-surface links use the researched darker blue. Dark-section headings and footer text use the matching dark palette.
- The dated [AWS reference](aws-color-reference.html) now records that the palette is applied locally. No production deployment or domain change was performed.

## Previous implementation baseline

Verified on October 23, 2026:

- `npm run typecheck`: passed with strict checking.
- `npm run build`: passed. All 13 Next.js entries generated successfully, including six website pages, the contact API, metadata routes, and not-found page. Public content pages are prerendered; contact is rendered per request.
- `npm run test:e2e`: **25 passed, 10 intentionally skipped, 0 failed** in 31.4 seconds. Skips avoid repeating desktop-only/mobile-only interactions, server endpoint checks, and axe scans in the other viewport project.
- All six routes returned HTTP 200 with unique titles, descriptions and correct canonicals, without page or console errors.
- No horizontal page overflow at 320px, 390px, 768px, 1440px, or 1920px.
- Automated axe scans on all six pages: zero detectable violations for WCAG 2 A/AA, 2.1 A/AA, and 2.2 AA tags. This does not establish complete WCAG conformance.
- Desktop product dropdown and mobile dialog verified with keyboard focus, Escape, focus restoration, touch/click navigation, and menu links.
- Product tabs, Play/Pause/Replay, CPMS sample referral → intake → visit confirmation, reset, and before/after controls passed.
- Reduced-motion tests verified a stable, immediately available headline and no moving scripted pointer.
- CPMS module disclosure works with keyboard input; implemented AI and planned work remain separately labeled.
- Contact product awareness, conditional CPMS fields, client errors, loading, retained input after an HTTP 502, unconfigured HTTP 503, invalid HTTP 422, and acknowledged success/focus passed. Configured delivery tests intercept browser requests; they do not verify an actual business webhook.
- Desktop and mobile screenshots of the homepage, portfolio, demonstration, CPMS, About, and Contact were captured and visually inspected. Contrast, the mobile header, smallest-width CPMS heading, and mobile form order were corrected during inspection.
- Optimized logo assets are 305 bytes each. The locally served Manrope variable font is 24,836 bytes.

The supplied HRMS destination is preserved exactly as `https://perseverehcm.com/`. External destination reachability could not be confirmed from this environment: the HTTP request timed out and the web tool could not access the service. The exact supplied URL is retained; no alternative destination was invented.

## Remaining configuration and limits

- Set `CONTACT_WEBHOOK_URL` and optionally `CONTACT_WEBHOOK_TOKEN` to enable real inquiry delivery. Until then, the interface clearly states that delivery is unavailable and cannot report success.
- No product screenshots were supplied; every product interface is labeled conceptual or illustrative and uses synthetic data. The original attachment was visually redrawn into SVG assets; its raster source is not present in the local checkout.
- No Lighthouse or field Core Web Vitals score was measured or claimed.
- Production hosting, domain/DNS changes, and the real delivery endpoint are not configured in this local checkout.

Next.js uses its supported Webpack compiler for development and production builds. Turbopack’s CSS worker could not bind its internal port under the original environment sandbox; Webpack completed successfully without changing the requested framework or runtime behavior.

To reproduce the visual captures while the app is running, use `node scripts/capture-previews.mjs`. The default output directory is `/tmp/persevere-previews`; override it with `PREVIEW_OUTPUT_DIR`.
