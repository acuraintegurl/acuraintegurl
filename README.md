# Tandem: the AI-first design system

A sellable design system for the moments AI products usually get wrong: thinking states, agent runs, tool calls, citations, approvals, provenance, errors and usage limits. Figma and React, sold as a digital product and marketed through social media.

## What's here

| Path | What |
|---|---|
| `index.html`, `site/` | Waitlist landing page, built with the kit's own live components |
| `design-system/project/` | The design system source: tokens, 18 React components, guidelines, cover |
| `docs/research.md` | Pattern research across current AI products (Mobbin), the evidence behind every component |
| `docs/business-plan.md` | Products, pricing, revenue math, stack, 13-week timeline, risks |
| `marketing/content-calendar.md` | 12 drafted posts (4 weeks), LinkedIn and X |
| `marketing/launch-kit.md` | Store page copy, email sequence, Product Hunt and Figma Community plan |
| `marketing/images/` | Ready-to-post 1080×1350 images rendered from live components |
| `scripts/` | `build-site.js` (tokens → site CSS), `render-social.js` (post images) |
| `playground/` | The original practice page |

## Working on it

```bash
node scripts/build-site.js      # after any change to design-system/project
node scripts/render-social.js   # regenerate post images (needs Playwright)
```

Open `index.html` in a browser to preview. To publish the site, enable GitHub Pages for this repo (Settings → Pages → deploy from branch, root folder).

## Before launch

1. Connect the waitlist: paste your email tool's form endpoint into `WAITLIST_ENDPOINT` in `site/landing.js`.
2. Check the name "Tandem" (trademark, domain, store) and buy the domain.
3. Read your employment contract's IP and outside-work clauses.
4. Build the Figma library, starting with the 10 free-sample components.
