# Competition: Tandem vs the two incumbents

*Last checked 13 December 2026. The incumbents' own sites were blocked from the build machine, so their feature lists come from their changelogs and docs as quoted in search results and third-party reviews. Check the ❓ cells by hand before using this in marketing.*

## The two incumbents

**shadcn/ui AI patterns ("AI Elements").** Vercel's AI Elements moved into shadcn/ui in October 2026, and the standalone package is deprecated at the end of November 2026. It's free, MIT-licensed code you copy into your app, built for the Vercel AI SDK. It has 21 patterns: Chain of Thought, Chat, Checkpoint, Confirmation, Context, File Tree, Inline Citation, Message, Model Selector, Plan, Prompt Input, Queue, Reasoning, Sources, Stack Trace, Subagent, Suggestion, Task, Terminal, Test Results and Tool. This is the default choice for any React team on the AI SDK.

**assistant-ui.** An MIT React library with about 30 chat primitives and a paid hosted backend (Assistant Cloud, reported as free up to 200 MAU, Pro around $50/month). Its strength is runtime: adapters for the AI SDK, LangGraph and others, plus thread persistence. Tool UIs include an approval card, an elicitation form and an option list. The registry reportedly adds an agent plan, a permission grant and a quota banner.

**Smaller players:** prompt-kit (free, about 20 chat components), the SAP AI Web UI Kit (a Figma kit with guidelines, tied to Fiori), and Figma Community kits such as SparkGPT (visual only, no code).

## What that means

Chat UI code is now free and good. **Nobody should pay for a message bubble, a prompt box or a tool-call accordion.** Tandem can't win by being a better chat kit. It has to sell what the free kits leave out, to the buyer they don't serve.

## Feature matrix

| | Tandem | shadcn AI patterns | assistant-ui |
|---|---|---|---|
| Price | $149–699 one-off | Free | Free core, paid cloud |
| Chat basics (message, prompt input, model picker, sources, reasoning, tool call) | ✅ | ✅ | ✅ |
| Works with Vercel AI SDK `UIMessage` | ✅ adapter, typechecked against v5, v6, v7 | ✅ native | ✅ adapter |
| Tool approval (approve, deny, edit) | ✅ graded by risk, with an "always allow" option | ✅ Confirmation | ✅ approval card |
| Multi-step agent run with steps, timer and stop | ✅ AgentRun | ✅ Plan / Task / Queue | ✅ agent plan (registry) |
| **Autonomy setting per agent** (ask always / risky only / act then tell) | ✅ AutonomyControl | ❌ | ❓ permission grant may overlap |
| **Undoable action receipt** (act first, undo window) | ✅ ActionReceipt | ❌ (Checkpoint restores chat state, not real-world actions) | ❌ |
| **Authorship / provenance** (who wrote what, by share) | ✅ ProvenanceBadge, ProvenanceMeter | ❌ | ❌ |
| **Inline suggestion with diff, accept or reject** in a document | ✅ SuggestionBlock | ❌ (Suggestion = prompt chips) | ❌ |
| **Memory people can see and erase** | ✅ MemoryNotice | ❌ | ❌ |
| Failure that keeps finished work and retries from the failed step | ✅ AIError | ❓ Stack Trace is a dev view | ❌ |
| Usage and limits | ✅ UsageMeter, limit errors | ✅ Context (tokens) | ✅ quota banner (registry) |
| Non-chat example screens (inbox, document co-editor) | ✅ | ❌ chat only | ❌ chat only |
| Plain CSS build (no Tailwind) | ✅ | ❌ | ❌ |
| Tailwind v4 build | ✅ | ✅ | ✅ |
| **Figma library** | 🔨 guide, specs and import sheet done; library not built | ❌ | ❌ |
| **Design guidance** (when to use, what to write, accessibility) | ✅ per component | Light API docs | ✅ design guide |
| Agent-readable DESIGN.md / llms.txt | ✅ | ❓ | ✅ design.md |
| Visual identity out of the box | ✅ warm, distinct, two signal colours | Neutral shadcn look | Neutral |

## Where Tandem wins

1. **It's for people trusting an agent with real work, not just chat.** The five trust-layer components (autonomy, receipts, provenance, suggestions, memory) have no direct equivalent in either library. They're also what B2B AI products get asked about in security reviews and sales calls.
2. **It's for designers.** Both incumbents are code-only. A product designer at an AI startup gets nothing for Figma from either. The Figma library is Tandem's biggest moat, and it isn't built yet.
3. **It doesn't make you switch.** The AI SDK adapter means a team already on shadcn or assistant-ui can add Tandem's trust layer alongside what they have. "Use both" is an easier sale than "replace".
4. **It works outside chat.** The inbox and document screens show agent work where most B2B products actually put it.

## Where Tandem loses, honestly

- **Price and reach.** Free beats $149 for anyone who only needs chat. shadcn has an enormous audience by default.
- **Runtime.** assistant-ui handles streaming state, persistence and multiple backends. Tandem is presentation only, which is fine, but say so.
- **Breadth of dev patterns.** shadcn covers coding-agent views (Terminal, File Tree, Test Results, Stack Trace) that Tandem doesn't. Don't chase these. They serve developer tools, not the B2B buyer.
- **Proof.** No users, no testimonials, no Figma file yet.

## Positioning

> **The trust layer for AI products.** Free kits give you the chat. Tandem gives you the parts that let people hand an agent real work (permissions, undo, authorship, memory), in Figma and in code, and it works with the AI SDK you already use.

- **Lead with:** the trust layer, and Figma plus code together.
- **Don't lead with:** chat components, or the component count.
- **Comparison line for social posts:** "Use shadcn for the chat. Use Tandem for everything that happens after the agent says 'I'll do it'."

## Pricing implications

- Keep **Core at $149** but make it clearly the **Figma library plus guidance**. That's the part with no free alternative, and the buyer is a designer.
- **Pro ($299)** adds code. The trust-layer components and the adapter justify the step up for teams already using a free kit.
- Consider a **trust-layer-only pack (~$79)** later for developers who already use shadcn and only want components 19–23 plus the adapter.
- Keep the **free sample** for reach, but make sure it includes one trust-layer component, so the difference shows. Swapping in ActionReceipt for SourceList is a good candidate.

## Verdict

On features, Tandem is now clearly differentiated. Five trust-layer components, non-chat screens, a dual CSS/Tailwind build and an AI SDK adapter add up to something neither incumbent offers, and it complements them instead of competing head-on.

It isn't yet **better for the target buyer**, because that buyer is a designer and the Figma library doesn't exist. Building that library (about 6–8 weekends with `docs/figma-build-guide.md` and `design-system/figma/sheet.html`) is the one task that turns "differentiated code" into "a product with no free equivalent."

## Sources

- [shadcn/ui changelog: AI Elements, October 2026](https://ui.shadcn.com/docs/changelog/2026-10-ai-elements)
- [shadcn/ui AI Elements docs](https://ui.shadcn.com/docs/ai-elements)
- [HextaUI: AI Elements deprecated, alternatives](https://hextaui.com/blog/ai-elements-deprecated-alternatives)
- [assistant-ui components](https://www.assistant-ui.com/components)
- [assistant-ui design guide](https://www.assistant-ui.com/design)
- [assistant-ui review and pricing (aicoolies)](https://aicoolies.com/tools/assistant-ui)
- [AI SDK UIMessage reference](https://ai-sdk.dev/docs/reference/ai-sdk-core/ui-message)
- [SAP AI Web UI Kit](https://www.sap.com/design-system/fiori-design-web/v1-142/resources/libraries/sap-ai-web-ui-kit)
- [SparkGPT Figma kit](https://www.figma.com/community/file/1480293580970193440/sparkgpt-premium-ai-chatbot-ui-kit-like-chatgpt)
- [CreateUI: best AI chat UI components for React](https://createui.co/blog/best-ai-chat-ui-components-react)
