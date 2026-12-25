# Portfolio Audit Report — 2026-12-25

Comprehensive audit of the 38 requested items (security, performance,
accessibility, contact form/privacy, UI/compatibility) after the previous
fix batch (commit 09f8051). Only tests actually executed are reported as
passed. No WCAG conformance claim is made; axe results are automated
checks only, and no real screen reader was available in this environment.

## Test counts

- Automated static checks (custom audit script): 57 checks, 55 pass,
  2 initial failures investigated — both were test-script artefacts
  (root-absolute 404 asset paths that do resolve; palette close label is
  localized "Close"/"بستن", present in both languages). After correction:
  57/57 pass.
- Browser tests (Playwright/Chromium headless, desktop 1280px + mobile
  390px + FA/RTL + reduced-motion): 20/20 pass.
- axe-core scan: 8 pages × light/dark × en/fa = 32 scans, 0 violations
  (37–45 passes per scan). Automated only — not a WCAG certification.
- i18n parity: pass (134 en keys, 134 fa keys).
- Internal links/assets: pass (after fixing the test script, see below).
- Lighthouse (local server, headless Chromium):
  - Mobile: Performance 81, Accessibility 100, Best Practices 100, SEO 100.
  - Desktop: Performance 100, Accessibility 100, Best Practices 100, SEO 100.
- Not run / not available: real screen reader (NVDA/VoiceOver), real
  Formspree submission (would send a real message; form logic tested
  locally in the previous batch), forced-colors visual check (CSS media
  query verified in code only), Netlify/Cloudflare `_headers` behaviour
  (file verified; GitHub Pages ignores it, documented in README).
- Pre-existing lint debt (not user-facing, not fixed in this pass to avoid
  rewriting healthy code): ESLint 575 errors (missing globals config for
  the multi-script architecture), stylelint 79, html-validate 33
  (doctype case, noscript inline style, dialog aria-label rule).

## Findings by area

### Security
- JS syntax: all 7 JS files parse (`node --check`).
- CSP inline-script SHA-256 hash matches on all 8 HTML pages
  (`sha256-Ga82np5SYP933qzgACSP9nrlH4kVbnhS2StOW6FhwVA=`); no
  `unsafe-inline`/`unsafe-eval`/wildcard for scripts. CSP demonstrably
  blocks injected inline script (it blocked the axe test injection until
  the test context used bypassCSP).
- Zero Google Fonts requests in HTML/CSS/JS and zero in live network log.
- innerHTML uses remain only with trusted, site-owned data (project data,
  translations, command list); contact-form messages use
  textContent/createElement (previous batch). No user input reaches
  innerHTML.
- No contact-form draft is written to localStorage/sessionStorage/
  IndexedDB; only theme/language/font preferences persist.
- `_headers` present for Netlify/Cloudflare Pages (CSP, frame-ancestors,
  nosniff, referrer, permissions-policy); GitHub Pages ignores it — meta
  CSP is what applies on the current host. Remaining: `style-src
  'unsafe-inline'` for existing inline styles.
- Formspree is the only external connect-src domain.

### Performance
- Hero (180) and intro/Psst (96) WebP frames load lazily near the current
  frame with dedup and concurrency cap; live load requested 26 frame
  files on desktop / 20 on mobile out of 276 total, 39/34 requests total.
- Poster fallback and last-valid-frame fallback in code; off-screen rAF
  stops via IntersectionObserver; Save-Data/slow-connection limits
  preloading; distant frames evicted from memory.
- Welcome Cube: reduced-motion stops auto-rotation/rAF, manual drag
  remains (verified in browser with reducedMotion emulation + code).

### Accessibility
- Keyboard: Tab focus lands visibly, Ctrl+K opens palette, Escape closes
  it, focus returns to opener; close button is a real `<button>` with
  localized accessible name.
- `:focus-visible` contrast styles, forced-colors media query,
  scroll-margin for anchored sections (code-verified; forced-colors not
  visually testable here).
- Projects/filter/search: single aria-live polite announcer, labels,
  aria-controls, aria-pressed, result counts, no-result message
  (previous batch tests + axe 0 violations).
- Disabled buttons: unified style, non-interactive.
- Form status: aria-live/alert, aria-invalid/describedby.
- Music control: SVG preserved, dynamic Play/Pause aria-label,
  aria-pressed, aria-hidden icons.

### Contact form & privacy
- Loading/success/error/disabled states; double-submit prevented.
- No personal data persisted; values stay in the form on failure, cleared
  only after successful Formspree response.
- XSS: HTML/JS-like input rendered as text; length limits in HTML
  (80/254/3000, verified in browser) and JS; email validation.
- Formspree transparency notice present in FA and EN (verified in
  browser). No portfolio privacy policy exists, so no link was added.

### UI & compatibility
- No horizontal overflow at 1280px or 390px; FA renders RTL; light/dark
  and en/fa all pass axe; local Vazir font loads, no external font
  requests; all internal links/assets resolve; images/SVG render with no
  console errors on desktop or mobile.

## Problems found and fixed in this pass

1. Misleading form-failure text said "Your text is saved" /
   «متنت ذخیره شده» although drafts are no longer stored. Changed to
   "Your text stays in the form…" / «متنت توی فرم می‌مونه…» (`app.js`).
2. `tests/links.js` crashed (`htmlFiles` used before declaration) — the
   link check never actually ran. Fixed; now passes.
3. `tests/axe-scan.js` crashed (`pages` undefined) and CSP blocked axe
   injection. Fixed page list and used a bypassCSP test context; now
   32 scans, 0 violations.

## Remaining problems

- Lint configurations do not match the codebase (see counts above);
  fixing them is tooling work, not site behaviour.
- `style-src 'unsafe-inline'` remains for inline styles.
- GitHub Pages cannot apply `_headers`; HTTP security headers beyond the
  meta CSP need a CDN/host that supports them.
- No real screen-reader or real Formspree submission test was performed.

## Changed files

- `app.js` (form-failure wording FA/EN)
- `tests/links.js`, `tests/axe-scan.js` (test harness fixes)
- `AUDIT-REPORT.md` (this report)

## Status summary

- Security: good — strict script CSP with correct hash, no external
  fonts, no stored personal data, single external form domain.
- Performance: desktop Lighthouse 100, mobile 81; frame lazy-loading
  verified in network log.
- Accessibility: axe 0 violations across 32 page/theme/language scans,
  Lighthouse accessibility 100 both form factors; not a WCAG claim.
- Responsive: verified 390px and 1280px, no overflow, RTL correct.
