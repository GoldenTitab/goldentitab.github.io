# Ali D. Shah — Portfolio v5 (merged)
Static site, no build step. Pages: `index.html`, `experience.html`, `case-*.html`, `404.html`; `koi/` and `auroralist/` are unchanged.
- Text (EN/FA): `content.js` (original dictionary) and `X`/`X2` in `app.js`/`pages.js`; skills, timeline tags: `data.js`
- Projects list: `P` in `app.js`; colors, spacing, borders: tokens at the top of `style.css`
- Page builders: `pages.js`; interactions: `fun.js`; gate, menu, hero frames, stack, music: `extra.js`

- Security headers: `_headers` (Netlify/Cloudflare Pages format) is scoped to the portfolio pages only, so `koi/`, `auroralist/` and `aurora-name-alert/` keep their own policies. GitHub Pages ignores `_headers` entirely — on the current host only the CSP `<meta>` in each page applies, and frame-ancestors/X-Frame-Options/Permissions-Policy/nosniff/referrer headers are NOT sent. No HSTS is set (host-managed). Verify with response headers on the actual host; the file's existence proves nothing.
- Music: the gate's Enter button starts it (browsers block sound before a click/tap); it resumes on other pages. Press `?` on the site for keyboard shortcuts.
- `tests/` come from the original site and target the old markup; update them before running `npm test`.

---
# Original README
# Ali D. Shah — Portfolio

> Personal portfolio website for Ali D. Shah, UI/UX designer and Flutter developer, and Computer Engineering student: about, skills, projects, journey and contact, in a responsive, bilingual (EN/FA) static site inspired by unseen.co.

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)

## Overview

This repository is the source of the personal site hosted on GitHub Pages at the `goldentitab.github.io` address. It presents Ali D. Shah as a designer and developer: a Computer Engineering student building simple, intuitive digital experiences, with a focus on UI/UX design, Flutter, and product thinking.

The journey told on the site starts with HTML, CSS and basic JavaScript, expands into WordPress and UI/UX design with Figma, and continues into Flutter and Dart for mobile apps. The site itself is built the same way: a static, responsive site with no build step, so it loads fast and is easy to maintain.

## Features

- **About** — who Ali is, what he works on, and the belief behind his work: good design is invisible, guiding people naturally without getting in the way.
- **Skills** — the tools and technologies he uses: UI/UX (Figma, wireframing, prototyping, user flows, design thinking, usability testing), front-end (HTML5, CSS3, JavaScript, WordPress, responsive design), and mobile (Flutter and Dart). Skill percentages match the level scale (90+ Master, 70–89 Advanced, 50–69 Intermediate, below 50 Beginner).
- **Projects** — selected work (8 cards), filter chips (All / Flutter / Web / Dart / Design), keyboard + touch + swipe support, RTL-safe.
- **Journey** — a timeline from starting programming, through web development and UI/UX design, to learning WordPress and then Flutter and Dart (`experience.html`).
- **Case studies** — one page per project: problem, solution, result (`case-*.html`).
- **Enter gate + music** — unseen-style entry screen (once per tab) with optional background music that resumes across pages.
- **Contact** — a "Let's work together" section and a "Get in touch" form, with an availability note for freelance work, honeypot spam protection, and a `mailto:` fallback.
- **404 page** — bilingual not-found page (`404.html`) in the site's style.
- **Responsive design** — layout adapts to mobile and desktop, with a bilingual (EN/FA) RTL interface.
- **SEO** — per-page titles/meta descriptions, Open Graph image, JSON-LD `Person` schema, sitemap, robots.txt, web app manifest, favicons.
- **Performance** — WebP images, LCP hero poster preloaded (responsive `srcset`), scroll frame sequences loaded progressively at low priority (sparse set first; full fill deferred to scroll/idle, skipped on Save-Data/2G), non-default fonts lazy-loaded.

## Tech Stack

| Area | Technology |
| --- | --- |
| Site type | Static website, no build step |
| Languages | HTML5, CSS3, vanilla JavaScript (IIFE, no modules) |
| Hosting | GitHub Pages (this repository, root) |
| Interface | Bilingual interface (language toggle EN/FA, RTL for Persian) |
| i18n | `window.T` keys in `content.js` (122 keys per language, EN/FA parity tested) |
| Themes | light (`#f6eef2`) / dark (`#0a0a14`), stored as `aliTheme` |
| Music | `audio/theme.mp3` (cross-page resume, preload=none) |
| Contact form | Formspree (`FORMSPREE_ID`) with honeypot; `mailto:` fallback |
| Images | WebP; hero poster `srcset` + preload; frame sequences in `images/hero-seq` (180) and `images/psst-seq` (96) |
| Favicons | `favicon.svg`, `aurora-logo-*-180.png`, `manifest.webmanifest`, `theme-color` |

## Getting Started

### Prerequisites

No build step or package installation is required to run the site. Any modern browser is enough.

The repository also includes optional dev tooling (`package.json`) for linting, validation, and Playwright tests — these are **not required** to view or deploy the site.

### Installation

```bash
git clone https://github.com/GoldenTitab/goldentitab.github.io.git
cd goldentitab.github.io
```

### Run

Open `index.html` directly in a browser, or serve the repository root with any static file server. The live site is published automatically by GitHub Pages from this repository.

### Test (optional dev tooling)

```bash
npm install            # devDependencies only: eslint, stylelint, html-validate, playwright, axe-core
npm test               # lint + HTML validation + i18n parity + axe
npm run test:playwright # browser smoke tests (gate, music, theme/lang, menu, hero, stack, form, links)
```

## Project Structure

```
index.html / experience.html / case-*.html / 404.html   # Pages
style.css, fun.css                                      # Styles
content.js, data.js, pages.js, app.js, fun.js, extra.js # i18n, data, page builders, app, playground, gate/frames
images/, audio/, fonts/                                 # Artwork, frame sequences, site music, Vazirmatn
robots.txt, sitemap.xml, manifest.webmanifest           # SEO
tests/                                                  # Playwright spec, i18n parity, link checker, axe scan, screenshot capturer
package.json                                            # dev tooling (not required to run the site)
auroralist/, koi/                                       # Separate side pages (not part of the portfolio UI)
.screenshots/                                           # Phase-C responsive screenshot matrix (gitignored)
AUDIT-LOG.md, AUDIT-REPORT.md, CHANGELOG.md             # Full audit trail
```

## Decisions for Ali (review these)

- **Unused file kept on purpose**: `aurora-name-alert/banner.jpg` is not referenced by any page in this repo; kept in case it is hotlinked/shared externally — delete it if not.
- **Contact email**: `suicidewithmeagain@gmail.com` appears on every page and in the `mailto:` fallback. Consider a neutral professional address as a single source of truth (recommended, not applied).
- **Music rights**: confirm you have the right to publish `audio/theme.mp3`; add a credit/license line, or replace with a licensed track.
- **Language strategy**: the site uses a client-side EN/FA toggle on a single set of URLs (no separate `/fa/` pages, no `hreflang`). This is simple and works well; let me know if you'd prefer language-specific URLs.

## Contributing

This is a personal portfolio. Corrections to a project description, a broken link, or a factual detail about the work are welcome as issues.

## License

No license file is present in this repository.

## Moving to shared hosting + custom domain

The portfolio is a static site with relative asset paths, so it can be uploaded
as-is to Apache shared hosting (cPanel/LiteSpeed) or any static host:

1. Upload the portfolio files (HTML/CSS/JS, `images/`, `audio/`, `fonts/`,
   `manifest.webmanifest`, `robots.txt`, `sitemap.xml`, `.htaccess`, `_headers`)
   to the domain root (`public_html`). Dev files (`tests/`, `node_modules/`,
   `package*.json`, `server.js`) are not needed; `.htaccess` also blocks them
   if uploaded by mistake.
2. `.htaccess` provides HTTPS redirect, security headers (same CSP as the
   page meta + `_headers`), compression, caching, MIME types and the custom
   404. On Netlify/Cloudflare Pages, `_headers` does the same job.
3. After the domain is live, replace `https://goldentitab.github.io` with the
   new origin in canonical/OG/Twitter/JSON-LD tags, `sitemap.xml` and
   `robots.txt` (one find-and-replace), then resubmit the sitemap in
   Google Search Console.
4. Verify response headers on the real host (e.g. `curl -I https://your-domain/`);
   GitHub Pages ignores both `.htaccess` and `_headers`.
