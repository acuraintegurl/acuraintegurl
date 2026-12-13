# Tandem

**The design system for products where people and AI work together.**

Tandem is an AI-first design system: tokens, components and rules for the interface patterns that ordinary design systems don't cover. These include thinking states, multi-step agent runs, tool calls, citations, approvals, provenance, AI-specific errors and usage limits. It comes from a review of how today's AI products handle these moments (see *Why these components* below). Most handle them inconsistently, and many handle them badly.

> Working name. Check trademark availability before launch.

## Principles

1. **Show the work.** An agent that's working should say what it's doing, how long it has been doing it and how to stop it. A bare "Thinking…" is never enough past three seconds.
2. **Mark who made what.** AI output, the person's edits and the person's own writing look different, always. The `agent` and `human` colours exist only to keep provenance clear.
3. **Ask before acting.** Anything that touches other people, money or can't be undone goes through an `ApprovalCard` that shows the literal action, not a summary of it.
4. **Fail specifically, keep the progress.** Errors name the real cause, keep every completed step and retry from where they stopped.
5. **Calm by default.** A warm neutral canvas, one ink, two signal hues. Colour carries meaning; it's never decoration.

## Voice

- Plain verbs, sentence case, no exclamation marks. "Retry from step 3", not "Oops! Something went wrong!"
- The agent narrates actions, not feelings: "Reading 12 sources", never "Pondering…" or "Working my magic".
- Numbers beat adjectives: "Send to 14 attendees?", not "Send to everyone?"
- Disclaimers are specific: "Prices change often", not "AI can make mistakes".

## Visual foundations

### Colour

A neutral-first palette: warm paper (`surface`), one near-black `ink`, and four signal hues that each mean one thing.

| Token | Means | Never use it for |
|---|---|---|
| `agent` (pine) | The AI: activity, generated content, citations | Buttons or links the person clicks to act |
| `human` (persimmon) | The person: their edits and authored content | Errors (that's `danger`) |
| `attention` (amber) | Needs the person: approvals, questions, approaching limits | Decoration or highlights |
| `danger` (red) | Failed or destructive | Plan limits (those are `attention`) |

Every text pairing listed in a token's usage note passes WCAG AA (4.5:1) in both light and dark themes. The one exception is `ink-subtle`, which is limited to placeholders and pending icons. Provenance marks differ in **shape** (agent = circle, human = diamond) as well as hue, so they survive colour blindness.

The primary button is `ink`, not a brand hue. Tandem keeps colour for meaning, so the person's next action is always the darkest thing on the page.

### Type

Two families: **Geist** for everything people read and **Geist Mono** for anything the machine produced verbatim (tool calls, output, model ids, timers). Both load from Google Fonts. Mono is a semantic signal: it means "this is raw machine text".

- `body` is 15/24. The generous leading is deliberate, because AI responses are long.
- Timers and durations use `mono-small` so counting digits don't jitter.

### Space, radius, elevation

A 4px base (`space-1`–`space-7`). Radii step from `radius-sm` (6px: chips, tool rows) through `radius-md` (10px: buttons, bubbles) to `radius-lg` (16px: cards, the prompt input). Cards at rest have a `line` border and no shadow. `shadow-pop` is only for things that float: menus and source cards.

### Motion

Motion only tells you something is alive: pulsing dots, a spinner, a streaming caret, a progress fill. No entrance animations. Every loop stops under `prefers-reduced-motion`.

### Iconography

24px grid, 1.75px stroke, round caps and joins, `currentColor`. They're drawn inline in the bundle (`Tandem.Icon`). No sparkles: Tandem marks the AI with the `agent` colour and the disc avatar, not with the sparkle that every AI product already uses.

## Components

| Group | Components |
|---|---|
| Basics | Button, Badge |
| Trust | ProvenanceBadge, ProvenanceMeter, SuggestionBlock, MemoryNotice, Citation, SourceList |
| Agent activity | ThinkingIndicator, StreamingText, AgentRun, ToolCall |
| Input | PromptInput, ModelPicker |
| Human in the loop | ApprovalCard, ChoicePrompt |
| Control | AutonomyControl, ActionReceipt |
| Conversation | Message, FeedbackBar, FollowUps |
| States | AIError, UsageMeter |

They're React 18 components on `window.Tandem` (`components/bundle.js`) with styles in `components/bundle.css`. Every value in them is a token. Props are documented in `components/index.d.ts`, and each component has its own guidelines.

## Why these components

They come from a review of thinking, agent-progress, citation, prompt-input, approval and error screens across current AI products on Mobbin. The gaps that review found:

- **Thinking states** are almost always a bare "Thinking…" with dots. Only a few products narrate the current step, show elapsed time, or give an estimate with a way to cancel. → `ThinkingIndicator`'s three levels.
- **Agent progress** looks different in every product: progress bars, checklists, deploy steppers, raw timelines. → One `AgentRun` with a segment bar, step states and nested `ToolCall`s.
- **Citations** range from side panels to bare link lists to source cards, and few show the exact supporting snippet. → `Citation` with a snippet card, plus `SourceList`.
- **Approvals** are mostly generic modals that summarise the action rather than showing it. → `ApprovalCard` with a literal preview and a risk level.
- **Errors** are often "An error occurred. Retry" with no cause, and the partial work is lost. → `AIError`, which keeps completed steps.
- **Provenance** (who made this?) is almost entirely missing. → `ProvenanceBadge` and the `agent`/`human` colour pair, plus `ProvenanceMeter` for whole documents and `SuggestionBlock` for AI changes that aren't accepted yet.
- **Autonomy** is all or nothing in most products: approve every step, or let the agent do anything. → `AutonomyControl` with three levels and a list of actions that always need approval, and `ActionReceipt`, so unattended actions leave an undoable record.
- **Memory** is usually invisible, which makes people distrust it. → `MemoryNotice` says what was saved at the moment it's saved, with Forget one click away.
