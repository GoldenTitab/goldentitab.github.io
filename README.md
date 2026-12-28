# Ali D. Shah — Portfolio

> Personal portfolio of Ali D. Shah, UI/UX designer and Flutter developer — a bilingual (EN/FA), cinematic-scroll static site with project case studies.

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![GitHub Pages](https://img.shields.io/badge/GitHub%20Pages-222222?style=for-the-badge&logo=githubpages&logoColor=white)

![Portfolio hero animation](docs/preview.gif)

## Overview

This repository is the source of the personal site hosted on GitHub Pages at [goldentitab.github.io](https://goldentitab.github.io/). It presents Ali D. Shah as a designer and developer: a Computer Engineering student building simple, intuitive digital experiences, with a focus on UI/UX design, Flutter, and product thinking.

The current site (portfolio v6) is a static site with no build step. It combines a cinematic scroll hero, skills, selected projects, a journey/experience page, and one case-study page per featured project. The site interface itself is bilingual (English/Persian, with RTL for Persian); this README is English only.

## Features

- **Cinematic scroll hero** — scroll-driven frame sequences (`images/hero-seq/`, `images/psst-seq/`) loaded progressively, with an enter gate and optional background music that resumes across pages.
- **About and skills** — who Ali is and the tools he uses: UI/UX (Figma, wireframing, prototyping, user flows, design thinking, usability testing), front-end (HTML5, CSS3, JavaScript, WordPress, responsive design), and mobile (Flutter and Dart).
- **Projects** — selected work with filter chips, keyboard, touch, and swipe support, RTL-safe.
- **Case studies** — one page per featured project: Vault (`case-vault.html`), Cipher (`case-cipher.html`), Stimme (`case-stimme.html`), Aurora Music Player (`case-music.html`), and Luffy (`case-luffy.html`).
- **Journey / experience** — a timeline from starting programming, through web development and UI/UX design, to WordPress and Flutter/Dart (`experience.html`).
- **Bilingual interface** — client-side EN/FA language toggle on a single set of URLs, with RTL layout for Persian and light/dark themes.
- **Contact** — a "Let's work together" section and contact form with honeypot spam protection and a `mailto:` fallback.
- **404 page** — bilingual not-found page (`404.html`) in the site's style.
- **SEO and performance** — per-page titles and meta descriptions, Open Graph image, JSON-LD `Person` schema, sitemap, robots.txt, web app manifest, WebP images, and lazy-loaded non-default fonts.

## Tech Stack

| Area | Technology |
| --- | --- |
| Site type | Static website, no build step |
| Languages | HTML5, CSS3, vanilla JavaScript |
| Hosting | GitHub Pages (this repository, root) |
| Interface | Bilingual EN/FA toggle, RTL for Persian, light/dark themes |
| Content | `content.js` (EN/FA text), `data.js` (skills and timeline data), `app.js` / `pages.js` (projects and page builders), `extra.js` (gate, menu, hero frames, music), `fun.js` (interactions) |
| Styles | `style.css` (design tokens at the top) and `fun.css` |
| Media | WebP images, hero frame sequences, `audio/theme.mp3`, Vazirmatn fonts in `fonts/` |
| Dev tooling | ESLint, Stylelint, html-validate, Playwright, axe-core, Lighthouse (optional; see `package.json`) |

## Getting Started

### Prerequisites

No build step or package installation is required to run the site. Any modern browser is enough. The dev tooling in `package.json` is optional and only needed for linting and tests.

### Installation

```bash
git clone https://github.com/GoldenTitab/goldentitab.github.io.git
cd goldentitab.github.io
```

### Run

Open `index.html` directly in a browser, serve the repository root with any static file server, or use the bundled dev server:

```bash
npm install
npm run dev
```

The live site is published automatically by GitHub Pages from this repository.

## Project Structure

```
index.html                     # Home: cinematic scroll hero, about, skills, projects, contact
experience.html                # Journey / experience timeline
case-vault.html                # Case study: Vault
case-cipher.html               # Case study: Cipher
case-stimme.html               # Case study: Stimme
case-music.html                # Case study: Aurora Music Player
case-luffy.html                # Case study: Luffy
404.html                       # Bilingual not-found page
style.css, fun.css             # Styles and design tokens
content.js, data.js            # EN/FA text, skills and timeline data
app.js, pages.js               # Projects list and page builders
extra.js, fun.js               # Enter gate, hero frames, music, interactions
images/, audio/, fonts/        # Artwork, frame sequences, site music, Vazirmatn
echo/                          # Echo functional pages (privacy, verify, recovery, pay)
vault/                         # Vault account pages (verify, reset)
koi/                           # Koi Pond page
tests/                         # Lint, i18n parity, axe, and Playwright checks
robots.txt, sitemap.xml        # SEO
manifest.webmanifest           # Web app manifest
package.json, server.js        # Optional dev tooling and dev server
```

## Usage

- Visit the live site at [goldentitab.github.io](https://goldentitab.github.io/).
- Use the language toggle to switch between English and Persian (RTL), and the theme toggle for light/dark mode.
- Scroll through the cinematic hero, browse projects with the filter chips, and open a case study for the problem, solution, and result behind each project.
- Press `?` on the site for keyboard shortcuts. Background music starts from the enter gate's Enter button (browsers block sound before a click/tap) and resumes on other pages.
- Subpaths hosted from this repository: [`/echo/`](https://goldentitab.github.io/echo/) (Echo pages), [`/vault/`](https://goldentitab.github.io/vault/) (Vault account pages), and [`/koi/`](https://goldentitab.github.io/koi/) (Koi Pond).

## Notes

- Security headers: `_headers` (Netlify/Cloudflare Pages format) and `.htaccess` (Apache) are included for other hosts, but GitHub Pages ignores both — on the current host only the CSP `<meta>` in each page applies. Verify with response headers on the actual host; the files' existence proves nothing.
- Tests: `npm test` runs lint, HTML validation, i18n parity, and axe checks; `npm run test:playwright` runs browser smoke tests. Some tests in `tests/` predate the current markup — update them before relying on their results.
- The portfolio is a static site with relative asset paths, so it can be uploaded as-is to any static host. If it moves to a custom domain, replace `https://goldentitab.github.io` with the new origin in canonical/OG/Twitter/JSON-LD tags, `sitemap.xml`, and `robots.txt`, then resubmit the sitemap in Google Search Console.

## Contributing

This is a personal portfolio. Corrections to a project description, a broken link, or a factual detail about the work are welcome as issues.

## License

No license file is present in this repository. All rights reserved.

## Author

Ali D. Shah ([@GoldenTitab](https://github.com/GoldenTitab))
