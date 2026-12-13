# Tandem: business plan

## The bet

AI features are everywhere, and their interfaces are inconsistent and often untrustworthy (see `research.md`). Existing UI kits cover buttons and forms, not thinking states, agent runs, approvals or provenance. A senior product designer can sell the missing layer as a one-time-purchase design system, to two groups:

1. **Product designers** at AI startups and inside larger companies adding AI → the Figma library.
2. **Founders and engineers building with AI coding tools** → copy-paste React components.

Built on evenings and weekends, sold through social media, with no client work.

## Products and pricing

| Tier | Price | Contents | Status |
|---|---|---|---|
| Free sample | $0 | 11 components: ThinkingIndicator, AgentRun, ToolCall, Citation, SourceList, ProvenanceBadge, ApprovalCard, AIError, Button, Badge, plus ActionReceipt as a taste of the trust layer. Tokens and guidelines. | **Ready**: `dist/tandem-sample.zip` |
| Core | $149 | All 23 components, Figma library, lifetime updates | Figma library **to build** |
| Pro | $299 | Core + React/Tailwind code + example app screens | React done; Tailwind version done (`tailwind/`, all 23, pixel-checked); AI SDK adapter done; 4 example screens done (`agent-workspace`, plus Tailwind `draft-review`, `agent-inbox`, `ai-sdk-chat`) |
| Team | $699 | Pro for up to 10 seats, client-work licence | Licence drafted (`docs/license-draft.md`), needs review |

**Founding offer:** the first 100 buyers get Pro for $99, which means lower prices for early buyers who get everything as it ships. Raise the price at each milestone ($99 → $149 → $199 → $299).

The free sample's job is to collect emails. It has to be good enough that people share it.

## Revenue math (be realistic)

- At an average of ~$200 a sale, **$10k a month ≈ 50 sales a month.**
- A common rule of thumb is that 1–3% of an engaged email list buys at launch. A 3,000-person list → 30–90 launch-week sales.
- **$1M** ≈ 5,000 sales. That's a multi-year outcome built on a growing list, follow-on products (Tandem for mobile, an AI landing page kit, a course on designing AI products) and Team licences.
- **Milestones:** 500 emails → first $1k → first $10k month → $100k in total.

## Stack (all have free or cheap tiers)

- **Store:** Lemon Squeezy or Gumroad. Handles VAT/sales tax, licence keys and file delivery.
- **Email list:** Buttondown, Kit (ConvertKit) or Beehiiv. Paste its form endpoint into `WAITLIST_ENDPOINT` in `site/landing.js`.
- **Site hosting:** GitHub Pages from this repo (Settings → Pages → deploy from branch, root). Free.
- **Domain:** about $12 a year. Check the name first (see Risks).
- **Free distribution:** Figma Community (publish the free sample as a Figma file).

## Timeline (about 5–8 hrs a week)

| Weeks | Goal | Done when |
|---|---|---|
| 1–2 | **Validate** | Landing page live, waitlist connected, 6 posts out, 100+ emails |
| 3–6 | **Figma library v1** | The 11 sample components in Figma with variants and auto-layout; free sample delivered by email |
| 7–8 | **Early access** | Lemon Squeezy page live at the $99 founding price; waitlist emailed |
| 9–12 | **Complete the kit** | All 23 in Figma, Tailwind version, 4 example screens; price goes to $149 |
| 13+ | **Public launch** | Product Hunt, Figma Community, a launch thread; price goes to $199 and then $299 |

## Weekly rhythm

- **Mon (30 min):** one post (a pattern breakdown, from `marketing/content-calendar.md`).
- **Wed (30 min):** one post, plus replies to comments.
- **Fri (30 min):** one post, plus check the numbers (followers, emails, sales).
- **Weekend (3–5 hrs):** build, one component or screen at a time.

## Metrics to track weekly

Email signups (the main number), post saves and shares (which patterns people want), sample-to-paid conversion, and refund rate.

## Risks

- **Employment contract.** Read the IP-assignment and outside-work clauses before launching. Build on your own time and equipment, and don't use anything from your employer.
- **Name.** "Tandem" is a working name and a common word. Search trademarks (USPTO, EUIPO), Gumroad/Lemon Squeezy and domains before you buy anything.
- **Fast-moving patterns.** AI UI changes quickly. Lifetime updates are a selling point and also a cost, so plan a quarterly update and say so.
- **Copycats.** Expected. Your defence is the guidelines, the research behind them and your voice on social media, not the pixels.
