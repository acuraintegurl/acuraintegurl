# Pattern research: how AI products handle the hard moments (Dec 2026)

Source: about 40 web screens from current AI products, reviewed on Mobbin. The 22 most useful are saved in the private Mobbin collection **"AI-first design system — pattern research"**:
https://mobbin.com/collections/b2d4ac94-e8ad-44fa-b6e2-e4127df77207

Each finding below maps to a Tandem component. These are also the raw material for the content calendar: every finding is a post.

## 1. Thinking states → `ThinkingIndicator`

- **Most products show a bare "Thinking…"** with animated dots and nothing else. Seen in [Voicenotes](https://mobbin.com/screens/63f45b9a-5148-4c7c-83df-a336f037c013), [ClickUp Brain](https://mobbin.com/screens/62284ada-24ea-4033-8b3a-92ecc11f028e), [Remote](https://mobbin.com/screens/7ed6bea8-583a-4272-955d-3121835297a6), [Replit](https://mobbin.com/screens/de74cd60-7862-49e9-b805-3c427e4c44a5) and [Searchable](https://mobbin.com/screens/5b1c6193-7557-47b2-9c17-f5fb0d2e10d2) ("Working for 8s").
- **Better:** [Perplexity](https://mobbin.com/screens/2460ef6c-5f63-45c8-8f73-8e95f3d904b7) narrates the step ("Reviewing the screenshot…") and shows a timer. [X / Grok](https://mobbin.com/screens/14325480-89b3-4952-bb9e-261b1da9b528) shows the sources it's searching.
- **Best:** [Mistral Le Chat](https://mobbin.com/screens/181ce284-3dcd-4d44-bb1f-368d2e5db997) deep research shows a progress visual, a source count, "15 min estimate" and Cancel.
- **Gap:** no shared rule for when to escalate. Tandem's three levels: quiet under 3s, narrated up to 30s, estimated after that.

## 2. Agent progress → `AgentRun`, `ToolCall`

- [Rox](https://mobbin.com/screens/107c729c-a68d-48e3-8ece-51d43eff4215): "Step 1 of 7", a progress bar, "3 min left" and tool chips. Strong.
- [Lindy](https://mobbin.com/screens/9f4affd5-f387-4149-860e-95c83f9bbba5): a checklist of steps with chevrons, next to whimsical loading copy ("Finding poetry in the parameters"), which works against trust.
- [Emergent](https://mobbin.com/screens/dff53201-0975-445f-b0e1-75aa0353d9ba): a deploy stepper with a timer on the active step.
- [Browserbase](https://mobbin.com/screens/a70eca33-be2c-4a76-81e9-87c449d81d81): a raw developer timeline of Reason and Tool events.
- **Gap:** every product invents its own format. No one separates "the plan" from "the raw tool log" cleanly.

## 3. Citations → `Citation`, `SourceList`

- [ChatGPT](https://mobbin.com/screens/b045e2cd-4f54-424a-97f6-4c5954f0c1e1): a research activity side panel. [Pi](https://mobbin.com/screens/8fbd56fa-2291-45ba-9f1d-0c138b22c8a8): a list of raw URLs. [WRITER](https://mobbin.com/screens/4a222df9-9ae9-40a0-972f-b0be9bfaa12f): source cards. [Dropbox Dash](https://mobbin.com/screens/f4ca9d48-c17a-40e5-98a2-f3a293483967): a list of matched documents.
- **Gap:** almost no one shows *the sentence that supports the claim*, which is the strongest trust signal there is.

## 4. Prompt input → `PromptInput`, `ModelPicker`

- The patterns are converging: a multi-line field, a "+" menu (files, connectors), tool chips, a model picker, mic, and send that turns into Stop. See [Dropbox Dash](https://mobbin.com/screens/536f1280-e59b-43c4-8dd0-3f0e91e15695), [Perplexity](https://mobbin.com/screens/d65a966f-651a-440e-bd6e-00a3aa801a46) and [Notion](https://mobbin.com/screens/58188761-2d93-43a2-be51-df5fee96707a).
- Dash describes models by what they're good at ("Most capable for complex reasoning"). Notion lists 10+ model names with no descriptions.
- **Takeaway:** this is now standard and expected, so the kit must include it, but it isn't where the opportunity is.

## 5. Approvals → `ApprovalCard`, `ChoicePrompt`

- [Navan](https://mobbin.com/screens/82d0c1eb-a54d-44f6-9753-52bffbd285b5): an inline "Confirm / Edit" under a summary card. Good placement, little detail.
- [Cofounder](https://mobbin.com/screens/52d55c74-ed5e-4f4f-adbf-40715cb4bb66): an ask-the-user card with options, a "Recommended" badge and "Decide all". Strong.
- [Wix](https://mobbin.com/screens/35f261f5-eab7-4824-8575-661043bd2341): a review-and-approve modal for agent-made blog posts.
- **Gap:** approvals summarise the intent rather than showing the literal action (recipients, payload), and none show a risk level.

## 6. Errors and limits → `AIError`, `UsageMeter`

- [Lightfield](https://mobbin.com/screens/99d01dcd-a6c6-4a51-8e61-b202b1fe08af): "An error occurred. Retry" after partial progress. The cause is unclear, and it's unclear whether the completed tasks are kept.
- [Workable](https://mobbin.com/screens/6e595a50-b038-4f65-90e7-0663719aaaa7): a limit-reached empty state that's clear, with one CTA.
- [Google Gemini](https://mobbin.com/screens/1cb3c785-d4df-4a3a-992d-e887d1129667): usage meters showing reset times. Good.
- **Gap:** errors are generic and throw away partial work. Plan limits are often styled as failures.

## 7. Provenance → `ProvenanceBadge`

- None of the reviewed screens marks which content was AI-generated and which a person edited. That's the clearest gap in the market, and Tandem's signature idea.
