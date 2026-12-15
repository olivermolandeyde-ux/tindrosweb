<!-- SPDX-License-Identifier: Apache-2.0 -->

# Tindr & Varde website

The public field guide to **Tindr**, an original desktop operating system for
x86-64 and AArch64, and **Varde**, the programming language made for it.

The site is built with [Astro](https://astro.build) as a static site. Pages are
pre-rendered to HTML; JavaScript is used only for small enhancements such as
the mobile menu, roadmap filters and glossary search.

Canonical domain: `https://tindr.konfidensiell.no`.

## Pages

| Path             | Page                                                    |
| ---------------- | ------------------------------------------------------- |
| `/`              | Home: language, OS, route, rules, field guide preview   |
| `/varde`         | The Varde language: why, compiler, self-hosting, rules  |
| `/tindr`         | Tindr OS: snapshot, architecture, ideas, ten promises   |
| `/roadmap`       | V0–V15 route with filters, open questions, Tindr track  |
| `/field-guide`   | Plain-language guide, searchable glossary, document map |
| `/download`      | Honest download page with marked placeholders           |
| `/404`           | Custom not-found page                                   |

## Stack

- Astro 7, static output
- TypeScript for content data and small client scripts
- Plain CSS with custom properties; no CSS framework
- `@astrojs/sitemap` for `/sitemap-index.xml`
- Self-hosted Fjord Sans, plus Fontsource variable Fraunces and JetBrains Mono

## Structure

```
src/
  components/     SiteHeader, SiteFooter, Mark, ContourField
  data/           roadmap, content, glossary, site navigation, releases.json
  layouts/        BaseLayout with SEO and Open Graph tags
  pages/          index, varde, tindr, roadmap, field-guide, download, 404
  styles/         global.css
public/
  art/            og.png
  brand/          official mark, icons, social image
  downloads/      placeholder download and official mark PNG
  fonts/          Fjord Sans (WOFF2 and OTF)
  favicon.svg     orange field-guide favicon
  robots.txt      allows crawlers, points at the sitemap
wrangler.jsonc    Cloudflare Workers static-assets deployment
```

## Content source of truth

- Varde route and status (V0–V15): the Varde roadmap provided in December 2026.
  V0–V13 are delivered. V14 is next: advanced language features and Varde IDE
  1.0. V15 is ready for production.
- Tindr OS snapshot: public Tindr OS material from November 2026. M0–M2 are
  done, M3 is underway, and M4–M22 are planned. This is labelled as a dated
  snapshot on the site.
- Downloads: `src/data/releases.json` still lists clearly marked placeholder
  files. Real UEFI images are not available yet.

## Development

```bash
npm install
npm run dev        # local dev server on port 3000
npm run build      # production build in dist/
npm run preview    # preview the production build
```

Node 22 or later is recommended.

## Deployment

The site is a static Astro build. Cloudflare Workers serves the files in `dist/`
as static assets; no Worker code or Cloudflare adapter is needed.

```bash
npm run deploy     # build, then deploy with Wrangler
```

`wrangler.jsonc` sets the Worker name, the compatibility date, the `./dist`
assets directory, and the custom 404 page. The Cloudflare build command remains
`npm run build`, and the deploy command remains `npx wrangler deploy`.

## Brand and licence

Fjord Sans and the two-peak Tindr mark were designed by Oliver Torden in 2026
and are licensed with the project under Apache-2.0. The Tindr & Varde site is
also licensed under Apache-2.0. See `LICENSE` and `NOTICE`.
