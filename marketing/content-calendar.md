# Content calendar: first 4 weeks (12 posts)

Platforms: **LinkedIn** (main) and **X** (same idea, shorter). Three posts a week: Mon, Wed, Fri.
Format: a carousel or a single image made from the live components (screenshot `index.html` or the design system's previews). Every post ends with one CTA pointing to the free sample.

**Ready-made images** in `marketing/images/`: `w1-mon-thinking`, `w1-wed-provenance`, `w2-mon-approval`, `w2-wed-citations`, `w3-mon-error`, `w3-wed-limits`, `w4-mon-agentrun`. For a video post, screen-record `examples/agent-workspace.html` (about 15 seconds from start to finished answer).

The rule: teach one pattern per post. Show the bad version, explain why, show the fix.

---

## Week 1: the problem

### Mon: "Thinking…" is a bug, not a state
**LinkedIn**
> I looked at how 20+ AI products show that they're working.
>
> Most of them show this: "Thinking…"
>
> No step. No time. No way out. After about 3 seconds, people start wondering if it's broken. After 10, they refresh, and you've lost the answer you were generating.
>
> The fix is to escalate as the wait gets longer:
> → under 3s: a quiet indicator is fine
> → 3–30s: say what it's doing ("Reading 12 sources") and show a timer
> → 30s+: show progress, an estimate and a Cancel button
>
> Mistral's deep research is the best example I found. Most products stop at level one.
>
> I'm turning patterns like this into a free design system for AI products. Link in comments.

**X:** "Thinking…" with no step, no timer and no cancel is a bug. Escalate: <3s quiet → 3–30s narrate + timer → 30s+ progress + ETA + Cancel. Thread on AI UX patterns 🧵

### Wed: Who wrote this?
> Here's a question your AI product probably can't answer: which parts of this document did the AI write, and which did a person change?
>
> I couldn't find a single product in my research that shows it.
>
> It matters the moment AI output gets shipped, sent or signed. My approach: two colours, two shapes. Agent = green circle. Human = orange diamond. Shape as well as colour, so it works for colour-blind users and in print.
>
> "AI-generated" → "Edited by you" the moment someone touches it.

### Fri: behind the scenes
> 10 years designing products in-house and as a consultant. This is the first time I've made something to sell instead of something for a client.
>
> It's an AI-first design system: the 23 components ordinary design systems don't have. Thinking states, agent runs, approvals, citations, errors.
>
> Building it in public, evenings and weekends. Free sample for anyone who wants it 👇

## Week 2: trust

### Mon: Approvals should show the action, not the intent
> "The agent wants to send an email. Approve?"
>
> Send *what*? To *whom*?
>
> A good approval card shows:
> 1. The action as a question, with real numbers: "Send to 14 attendees?"
> 2. The literal payload: recipients, subject, first lines
> 3. A risk level: Low impact / Changes data / Irreversible
> 4. Deny · Edit · Approve. Never only "OK"
>
> This card is where people decide whether they trust your agent. Don't summarise it.

### Wed: Citations: show the sentence
> Most AI citations link to a page. The best ones show the *sentence on that page* that backs the claim.
>
> Hover → domain, title, the exact quote. That's the difference between "trust me" and "check me".

### Fri: Poll
> Which AI moment is hardest to design?
> ○ Thinking / waiting states
> ○ Agent approvals
> ○ Errors halfway through a task
> ○ Showing sources
> (Use the winner for the Week 4 deep dive.)

## Week 3: when things go wrong

### Mon: The worst AI error message
> "An error occurred. Retry."
>
> Seen after an agent had already finished 3 of 5 tasks. Did those survive? What failed? Retry *everything*?
>
> A good AI error does four things:
> → says where it stopped ("Stopped at step 3 of 5")
> → names the real cause ("q3-report.pdf is password-protected")
> → lists what it kept
> → retries from the failed step, not from zero

### Wed: Limits aren't failures
> Hitting your plan's usage limit isn't an error. Stop making it red.
>
> Amber, not red. Say when it resets. Warn at 80%, not 100%. Offer the upgrade only then.

### Fri: Progress update + first look at the Figma library
> Week 3 of building an AI design system in public: [screenshot]. X people on the waitlist so far. Here's what I learned from the first 10 replies… (fill in real numbers)

## Week 4: agents

### Mon: Anatomy of an agent run (carousel)
> 1/ The header: task title, "Step 3 of 5 · 1:14", Stop
> 2/ The segment bar: progress at a glance, even collapsed
> 3/ Step states: done / active / waiting for you / failed / to do
> 4/ Tool calls nested under the step that made them, collapsed by default
> 5/ When the agent needs you: the step turns amber and an approval appears right below

### Wed: Deep dive on the poll winner
### Fri: Early-access announcement
> The founding price is open for the first 100: Pro (Figma + React) for $99 instead of $299. Waitlist gets it first, 48 hours early.

---

## Comment-reply bank

- "Can I use this with shadcn/Tailwind?" → "Yes. The tokens are CSS variables, so they map onto shadcn's in a few lines. The Pro tier includes a Tailwind version."
- "Is this free?" → "There's a free 10-component sample. The full kit is a one-time purchase."
- "How is this different from [UI kit]?" → "Most kits cover buttons and forms. Tandem only covers the AI moments: thinking, agents, approvals, citations, errors, provenance."
