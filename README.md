# Tandem: the AI-first design system

A sellable design system for the moments AI products usually get wrong: thinking states, agent runs, tool calls, citations, approvals, provenance, errors and usage limits. Figma and React, sold as a digital product and marketed through social media.

## What's here

| Path | What |
|---|---|
| `DESIGN.md`, `llms.txt` | Agent-readable rules: what AI coding tools (Claude Code, Cursor, v0) read before they build with Tandem. Generated |
| `index.html`, `site/` | Waitlist landing page, built with the kit's own live components |
| `design-system/project/` | The design system source: tokens, 23 React components, guidelines, cover |
| `tailwind/` | All 23 components as typed React + Tailwind v4 source (Pro tier), with a generated `tandem.css` theme |
| `examples/agent-workspace.html` | A full, interactive agent-run screen built only from Tandem components (fictional data) |
| `examples/draft-review.html` | Tailwind example: co-writing a document with an agent, with provenance on every paragraph. Source: `tailwind/examples/draft-review.tsx` |
| `examples/ai-sdk-chat.html` | Tailwind example: the Vercel AI SDK adapter rendering every message part and tool state, including approvals |
| `examples/agent-inbox.html` | Tailwind example: a team's background agents, covering approvals, live runs, failures and credit limits. Source: `tailwind/examples/agent-inbox.tsx` |
| `dist/tandem-sample.zip` | **The free sample** (lead magnet): 11 components, tokens, guidelines, demo page. Attach it to your welcome email |
| `docs/research.md` | Pattern research across current AI products (Mobbin), the evidence behind every component |
| `docs/business-plan.md` | Products, pricing, revenue math, stack, 13-week timeline, risks |
| `docs/figma-build-guide.md` | Step-by-step spec for building the Figma library: variables, styles, icons, all 23 components, QA, publishing |
| `docs/competition.md` | Tandem vs shadcn AI patterns and assistant-ui: feature matrix, positioning, pricing, verdict |
| `design-system/figma/sheet.html` | Every component and state, light and dark, as labelled frames to import with html.to.design |
| `design-system/figma/` | Token files (W3C format) to import as Figma variables, with Light and Dark modes |
| `docs/license-draft.md` | Plain-language licence terms for each tier (get it reviewed) |
| `marketing/content-calendar.md` | 12 drafted posts (4 weeks), LinkedIn and X |
| `marketing/launch-kit.md` | Store page copy, email sequence, Product Hunt and Figma Community plan |
| `marketing/images/` | Ready-to-post 1080×1350 images rendered from live components |
| `scripts/` | `build-site.js` (tokens → site CSS), `build-tailwind.js` (tokens → Tailwind theme), `render-social.js` (post images) |
| `playground/` | The original practice page |

## Working on it

```bash
node scripts/build-site.js      # after any change to design-system/project
node scripts/build-sample.js    # rebuild the free sample zip
node scripts/build-figma-tokens.js  # regenerate the Figma token files
node scripts/build-tailwind.js  # regenerate tailwind/tandem.css from the tokens
npm install && npm run build:examples  # rebuild the Tailwind example pages
npm run typecheck               # strict TypeScript check of tailwind/
node scripts/build-design-md.js # regenerate DESIGN.md and llms.txt
node scripts/render-social.js   # regenerate post images (needs Playwright)
```

Open `index.html` in a browser to preview. To publish the site, enable GitHub Pages for this repo (Settings → Pages → deploy from branch, root folder).

## Before launch

1. Connect the waitlist: paste your email tool's form endpoint into `WAITLIST_ENDPOINT` in `site/landing.js`.
2. Check the name "Tandem" (trademark, domain, store) and buy the domain.
3. Read your employment contract's IP and outside-work clauses.
4. Build the Figma library with `docs/figma-build-guide.md`, starting with the 11 free-sample components.
5. Have the licence terms in `docs/license-draft.md` reviewed before you sell.
