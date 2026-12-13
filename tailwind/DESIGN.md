---
name: Tandem
description: AI-first design system for products where people and AI agents work together.
version: 1
components: 23
---

# DESIGN.md: Tandem

> For AI coding agents. Read this before you build or change any UI in this project. It's generated from `design-system/project/` by `scripts/build-design-md.js`; don't edit it by hand.

## Hard rules

1. **Use Tandem components for every AI moment.** Don't hand-roll thinking states, tool rows, approvals, citations, errors or usage bars. The component list is below. If none fits, compose from them and follow the rules here.
2. **Anything with side effects asks first.** Sending, posting, paying, deleting and contacting people go through `ApprovalCard`, showing the literal payload (recipients, amounts, text), not a summary. Risk: `low` = reversible and private, `medium` = changes shared data, `high` = irreversible, money or external people. Never offer "Always allow" for `high`.
3. **Mark who made what.** AI output carries `agent` marks (circle); the person's writing carries `human` marks (diamond). AI changes to a person's content start as `SuggestionBlock` and become AI-generated only when accepted. Never present AI text as the person's.
4. **Show the work.** Past 3 seconds, a wait narrates what it's doing (`ThinkingIndicator level="narrated"`). Past 30 seconds it gives an estimate and a Cancel button (`level="estimated"`). Multi-step work is an `AgentRun` with a Stop button.
5. **Fail specifically and keep progress.** Errors use `AIError` with the real cause in one sentence, the completed steps kept, and "Retry from step N". Never write "Something went wrong" on its own.
6. **Colour means something.** `agent` = AI, `human` = the person, `attention` = needs the person, `danger` = failed or destructive. Never use them as decoration or brand colour. The primary button is `ink`.
7. **No sparkle icons.** The AI is marked by the `agent` colour and the disc avatar.
8. **Accessible by default.** Keep each component's `role`, `aria-live` and labels. Every loop stops under `prefers-reduced-motion`. Don't put `ink-subtle` on text people must read.

## Voice

- Plain verbs, sentence case, no exclamation marks. "Retry from step 3", not "Oops! Something went wrong!"
- The agent narrates actions, not feelings: "Reading 12 sources", never "Pondering…" or "Working my magic".
- Numbers beat adjectives: "Send to 14 attendees?", not "Send to everyone?"
- Disclaimers are specific: "Prices change often", not "AI can make mistakes".

## Tokens

### Colour (light / dark)

| Token | Light | Dark | Use |
|---|---|---|---|
| `surface` | #f7f6f2 | #151513 | Page background. Warm paper, never pure white, so raised cards read without heavy shadows. |
| `surface-raised` | #ffffff | #1f1f1c | Cards, message bubbles from the assistant, menus, the prompt input. |
| `surface-sunken` | #efede6 | #0e0e0d | Wells: tool output, code, the user's own message bubble, inactive tracks. |
| `line` | #e2dfd6 | #2f2e2a | Hairline dividers and card borders. Decorative only; never the sole edge of a control. |
| `line-strong` | #8f8a7e | #77736a | Control borders (inputs, quiet buttons, checkboxes). Meets 3:1 against surface and surface-raised in both themes. |
| `ink` | #1b1a17 | #f2f0ea | Primary text on surface, surface-raised and surface-sunken. Also the fill of the primary button. |
| `ink-muted` | #5f5c54 | #a8a499 | Secondary text: timestamps, step details, captions. 4.5:1+ on every surface in both themes. |
| `ink-subtle` | #8a867b | #77736a | Placeholder text and pending-step icons only. Below 4.5:1 by design; never for content a person must read. |
| `on-ink` | #f7f6f2 | #151513 | Text and icons on an ink fill (primary button, send button). |
| `agent` | #2f6b5a | #6fbfa5 | The agent's colour: AI activity, generated content markers, thinking indicators, citations. Text-safe on surface and surface-raised. |
| `agent-soft` | #e3efe9 | #1a2c26 | Background for agent chips, the active step row, AI-generated badges. Pair with agent text. |
| `on-agent` | #ffffff | #0d1a16 | Text on an agent fill (citation markers, progress fills with labels). |
| `human` | #b4441a | #f2905f | The person's colour: their edits to AI output, their authored content, 'edited by you' marks. Text-safe on surface and surface-raised. |
| `human-soft` | #f8e6dc | #3a2118 | Background for human-provenance badges and highlighted user edits. Pair with human text. |
| `attention` | #8a5a00 | #f0b44c | Needs-you states: an approval waiting, a question from the agent, a usage limit approaching. |
| `attention-soft` | #fbefd5 | #33270f | Background of approval cards and waiting steps. Pair with attention or ink text. |
| `danger` | #b42318 | #f97066 | Failures and destructive actions: a failed step, 'Deny', a hard limit reached. |
| `danger-soft` | #fdeceb | #3a1614 | Background of error states. Pair with danger or ink text. |
| `focus` | #2456d6 | #7aa2ff | Keyboard focus ring on every interactive element: 2px ring, 2px offset. |

Tailwind: `bg-{token}`, `text-{token}`, `border-{token}` (for example `bg-agent-soft text-agent`). Plain CSS: `var(--{token})`. Dark mode: `class="dark"` or `data-theme="dark"` on an ancestor, or automatic from the OS.

### Type

Families: sans `Geist`, mono `"Geist Mono"`. Use mono only for text the machine produced verbatim: tool calls, output, ids and timers.

| Style | Size/line weight | Use |
|---|---|---|
| `display` | 40px/44px 600 -0.02em | Marketing heroes and empty-state headlines. One per view. |
| `title` | 22px/28px 600 -0.01em | Page and panel titles. |
| `heading` | 16px/24px 600 | Card titles, approval headings, section labels inside a response. |
| `body` | 15px/24px 400 | Messages and long-form AI responses. 24px leading keeps generated text readable. |
| `small` | 13px/20px 400 | Step details, captions, helper text. |
| `label` | 12px/16px 500 0.01em | Badges, chips, button text in compact controls. |
| `mono` | 13px/20px 400 | Tool calls, tool output, model ids. Mono marks text the machine produced verbatim. |
| `mono-small` | 12px/16px 400 | Timers, token counts, durations. Tabular by nature, so numbers do not jitter while counting. |

Tailwind: `text-display`, `text-title`, `text-heading`, `text-body`, `text-small`, `text-label`, `text-mono`, `text-mono-small`.

### Space, radius, shadow

| Token | Value | Tailwind |
|---|---|---|
| `space-1` | 4px | `p-1`, `gap-1` |
| `space-2` | 8px | `p-2`, `gap-2` |
| `space-3` | 12px | `p-3`, `gap-3` |
| `space-4` | 16px | `p-4`, `gap-4` |
| `space-5` | 24px | `p-6`, `gap-6` |
| `space-6` | 32px | `p-8`, `gap-8` |
| `space-7` | 48px | `p-12`, `gap-12` |
| `radius-sm` | 6px | `rounded-sm` |
| `radius-md` | 10px | `rounded-md` |
| `radius-lg` | 16px | `rounded-lg` |
| `radius-pill` | 999px | `rounded-full` |
| `shadow-pop` | menus and popovers only | `shadow-pop` |

Cards at rest have a 1px `line` border and no shadow.

## Components

Import from the Tailwind folder (`@/components/tandem`) or use `window.Tandem` with the plain-CSS bundle. Props are typed in `index.d.ts`. For the Vercel AI SDK, render `useChat()` messages with `AIThread` from `adapters/ai-sdk`. Don't map message parts by hand.

### Basics

#### Button

Actions a person takes: run, approve, edit, retry. **Primary** (an `ink` fill with `on-ink` text) appears at most once per view, for the thing that view is for: "Run agent", "Approve". **Quiet** is the default: `surface-raised` with a `line-strong` border. **Ghost** has no border, for Cancel and Skip. Destructive actions use ghost plus `td-btn-danger` (`danger` text), because a filled red button reads as an alarm, not a choice.

- Label = verb first, sentence case: "Retry step", not "Retry" or "RETRY".
- Two sizes: `md` (36px) for page actions, `sm` (28px) inside cards.
- Never put the agent colour on a button. `agent` marks what the AI did, not what the person can do.

#### Badge

One or two words of status. Tone always means something: `agent` = the AI, `human` = the person, `attention` = needs the person, `danger` = failed. Neutral is the default and is right most of the time.

- Soft background (`*-soft`) with the matching text token. All pairs pass 4.5:1 in both themes.
- `mark="agent"` adds a circle and `mark="human"` adds a diamond. Provenance is told apart by shape as well as hue, so it survives colour blindness and greyscale printing.

### Trust

#### ProvenanceBadge

Says who made a piece of content: the AI, the person, or both. This is the core idea of Tandem. Once AI output and human work sit side by side, people need to know which is which before they trust, ship or sign it.

| kind | Means | Look |
|---|---|---|
| `generated` | Produced by the AI, untouched | `agent` filled, circle |
| `suggested` | Proposed by the AI, not yet accepted | `agent` outline, circle |
| `edited` | AI output the person changed | `human` filled, diamond |
| `human` | Written by the person | `human` outline, diamond |

Put it next to the content's title or in the message header, never floating over the content. Switch `generated` to `edited` the moment the person changes the text.

#### ProvenanceMeter

Shows how much of a document the AI wrote, how much a person edited and how much a person wrote, in words. Use it in document headers, before sending or publishing, and anywhere authorship matters: hiring, school, legal, journalism or customer messages.

- **Three segments**, which differ in shape as well as hue: AI-generated (agent, circle), Edited by you (human at 55%, diamond), Written by you (human, diamond). The same marks are used in ProvenanceBadge.
- Count text that a person accepted unchanged as AI-generated. Once a person changes it, count it as Edited.
- Pending suggestions aren't counted until they are accepted.
- `compact` drops the card and title for headers and toolbars.
- The whole meter has a single text alternative ("Who wrote this: AI-generated 43%, …"), so screen readers get the numbers, not the bars.

#### SuggestionBlock

An AI change proposed inside a document or form, kept separate from accepted text until a person decides. Use it whenever an agent writes into something a person owns.

- A **dashed agent border** and a soft fill mean "not yours yet". After Accept, the block becomes a solid agent rail with an *AI-generated* badge, so its provenance stays visible.
- **Reason** (optional): one line on why, such as "Shorter, and cites your pricing FAQ".
- **Original** (optional): the text being replaced, struck through above the suggestion, so the change is reviewable without a diff tool.
- **Actions**: Accept (primary), Edit first (optional), Reject (danger). A rejected suggestion collapses to a one-line note.
- While `streaming`, the actions are hidden. Never let people accept half a sentence.

#### MemoryNotice

Tells a person, at the moment it happens, that the agent saved something to use later, and lets them forget it in one click. Hidden memory is one of the fastest ways to lose trust in an assistant.

- Show it inline, right after the message that caused the memory: "Memory updated: You report prices per seat, per month, in USD."
- Quote the memory as the agent will use it, in plain words, not as a summary.
- **Forget** works immediately and confirms what changed. **Manage** opens the full memory list.
- Never save sensitive categories (health, finances, other people's details) without asking first. Use ApprovalCard for that.

#### Citation

An inline, numbered marker that ties a claim to its source. Hover or focus shows a source card with the domain, title and the exact supporting snippet. The `agent` colour marks it as part of the AI's answer.

- Put the marker right after the claim it supports, before the punctuation.
- The snippet is the strongest trust signal there is: show the sentence that backs the claim, not the page's meta description.
- Number in order of first appearance and reuse a number when the same source supports a later claim.
- Pair it with a `SourceList` at the end of the answer.
- The source card opens below the marker and flips to align with its right edge when there is no room, so it never runs off-screen.

#### SourceList

Every source the answer used, numbered to match its `Citation` markers. It sits at the end of the response, above `FeedbackBar`.

- Same numbers as the inline markers, same order.
- Show the domain as well as the title: people judge a source by its domain first.

### Agent activity

#### ThinkingIndicator

Shows that the AI is working, and says more the longer it takes. Most products stop at a bare "Thinking…". Tandem escalates in three levels, because waiting with no information is where people lose trust and hit refresh.

| level | Use when the wait is | Shows |
|---|---|---|
| `quiet` | under ~3s | Pulsing `agent` dots + label |
| `narrated` | 3–30s | + the current step in plain words + elapsed time (`mono-small`, so digits don't jitter) |
| `estimated` | over ~30s | A card with progress, a time estimate and **Cancel** |

- Narrate actions, not feelings: "Reading 12 sources", never "Pondering…".
- Offer Cancel whenever a wait can pass 30s.
- Announced politely to screen readers (`role="status"`). Motion stops under `prefers-reduced-motion`.

#### StreamingText

Text that arrives as the model generates it, with an `agent`-coloured caret at the end while streaming. Use `body` (15/24) for streamed responses; the generous leading keeps a fast-growing paragraph readable.

- Remove the caret the moment streaming ends. A blinking caret on finished text looks like a stall.
- Keep the scroll position pinned to the bottom only while the person hasn't scrolled up.
- `aria-busy` is set while streaming so screen readers don't read a half-sentence.

#### AgentRun

A multi-step task the agent is carrying out: the plan, where it is in it, what each step used, and a way to stop. Use it wherever an agent runs for more than a few seconds or calls tools.

- **Header**: a status icon, the task title (what the person asked for, not what the agent calls it), "Step 3 of 5 · 1:14" and **Stop** while running.
- **Segment bar**: one segment per step, so how far along it is reads at a glance without the list open.
- **Steps**: done = check in `ink-muted`, active = spinner on an `agent-soft` row, waiting = pause icon on an `attention-soft` row, failed = `danger` x, pending = hollow ring. Status is also given as screen-reader text, so it isn't conveyed by icon alone.
- Nest a `ToolCall` under the step that made it. Raw tool output stays collapsed by default.
- When a step needs the person, set it to `waiting` and put an `ApprovalCard` or `ChoicePrompt` directly after the run.

#### ToolCall

One action the agent took with a tool: the tool, its main argument, status and duration, with the raw output a click away. Monospace (`mono`) marks it as verbatim machine text, so nobody mistakes it for the agent's prose.

- Collapsed by default. People who want to verify can expand it, and everyone else isn't drowned in JSON.
- Show the single most meaningful argument (the query, the file), not the whole payload.
- Failed calls show the tool's own error message in the output, not a generic "Something went wrong".

### Input

#### PromptInput

Where the person tells the agent what to do. It follows the pattern people already know from leading AI products: a multi-line field, attachments above it, a tool row below, and a send button that turns into Stop while the agent works.

- **Enter sends, Shift+Enter adds a new line.** Send is disabled while the field is empty.
- Attachments show their type (`PDF`, `CSV`) in mono and can each be removed.
- Mode chips (Web search, Deep research) are toggles, and `agent-soft` marks them as on.
- Pass `busy` while generating: send becomes a stop square (`aria-label="Stop generating"`).
- The border goes from `line-strong` to `ink` on focus. The field is the most important control on the page.

#### ModelPicker

Lets the person choose a model by what it's good at, not by its version number. Every option gets a one-line description. "Auto" comes first and is the default.

- Describe each model by outcome ("best for long documents"), never by parameter count or release date.
- Keep it to 3–5 options; put the rest behind "More models".
- Mark at most one option as Recommended.

### Human in the loop

#### ApprovalCard

The agent pauses and asks before an action that affects other people, costs money or can't be undone. This is where people decide whether they trust an agent, so the card shows exactly what will happen, not a summary of the intent.

- **Header** in `attention`: "Needs your approval" plus a risk badge (Low impact / Changes data / Irreversible).
- **Title** is the action as a question, with the real numbers: "Send the follow-up email to 14 attendees?"
- **Preview well** shows the tool, the target and the literal payload in `mono`.
- **Actions**: Deny (ghost, `danger`), Edit (quiet), Approve (primary). "Always allow in this chat" is off by default and is never offered for `high` risk in production.
- Once a decision is made, the card collapses to a one-line record of it. It stays in the transcript as the audit trail.

#### ChoicePrompt

The agent hits a real fork and asks the person to pick, instead of guessing. Each option is a radio card with a one-line consequence, and the agent can mark one as Recommended.

- Ask only when the choice changes the outcome. Otherwise decide, and say what you decided in the run.
- 2–4 options, each with its consequence in plain words.
- Always offer "Let the agent decide", so the person never feels stuck.
- After submitting, the card collapses to "You chose: …".

### Control

#### AutonomyControl

Lets a person decide how much an agent may do without asking. Trust in an agent grows over time. A visible, reversible setting lets people start cautious and relax as the agent earns it, without abandoning the product.

- **Three levels**, each with a plain-words description of what will and won't happen: *Ask before every action*, *Ask only for risky actions* (default), *Act, then tell me*. The bars on the right give a quick read of how autonomous each level is.
- **Always asks first** (`alwaysAsk`) lists actions that need approval at every level, such as payments, deletion and contacting customers. Show it whenever it isn't empty. It's the promise that makes the higher levels feel safe.
- Put it in agent settings and link to it from ApprovalCard's "Always allow" choice, so people can see and undo what they granted.
- Pair *Act, then tell me* with ActionReceipt, so every unattended action leaves an undoable record.
- Never default a new agent to *Act, then tell me*.

#### ActionReceipt

The record an agent leaves after it acts on its own. It confirms what changed and, where possible, offers a short window to undo. It replaces the approval step for low-risk actions without taking control away from the person.

- **Title** states the result with real numbers: "Moved 38 CRM accounts from Priya to Jonas", not "Task complete".
- **Undo** shows the seconds left and a thin timer line along the bottom edge. When the window closes, the meta line says "Can no longer be undone", so nobody discovers it by clicking.
- After an undo, the receipt changes to an *Undone* state and stays in the log.
- **View** opens the details: the run, the diff or the affected records.
- Pass no `onUndo` for actions that can't be reversed. Better still, require approval for those (see AutonomyControl's `alwaysAsk`).
- Use `undoSeconds` long enough to read the title and decide: 10 seconds minimum, 30 for bulk changes.

### Conversation

#### Message

One turn in a conversation. The person's turns sit right-aligned in a `surface-sunken` bubble. The assistant's turns are full-width with no bubble, headed by the agent avatar (an `agent` disc), its name, the time and a `ProvenanceBadge`.

- Assistant messages stay unboxed because they are long and often hold tables, code and citations. A bubble would cramp them.
- The footer slot holds `FeedbackBar`, `FollowUps` or a short disclaimer in `ink-muted` 12px. Write a specific disclaimer ("Prices change often") rather than a generic "AI can make mistakes".

#### FeedbackBar

Copy, regenerate and rate a response. A thumbs-down opens one row of reason chips, so feedback is useful without a form.

- Icon buttons only, 32px, `ink-muted` at rest. The pressed rating turns `agent` on `agent-soft`.
- One tap to choose a reason, then a one-line thank-you. Never open a modal.
- Keep the reasons to four, phrased the way people would say them.

#### FollowUps

Up to three suggested next prompts after an answer, each a full sentence the person could have typed. Choosing one sends it as their message.

- Suggest what to do next with the result ("Turn this into a brief"), not questions about the AI.
- Three at most. Separate them with hairline rules (`line`), not chips, so they read as sentences.

### States

#### AIError

When an AI run fails or hits a limit, this says what went wrong in specific terms, keeps what already finished, and offers the next step. Real products often show "An error occurred" and throw away the partial work.

- **Title** says where it stopped: "Stopped at step 3 of 5", not "Error".
- **Reason**: one sentence in plain words, naming the real cause (the file, the limit, the timeout).
- **Kept from this run** lists the completed steps with checks, so the person can see nothing is lost, plus the failed step in `danger`.
- **Actions**: retry from the failed step (never from the beginning) and one alternative.
- `kind="limit"` uses `attention`, not `danger`: hitting a plan limit isn't a failure, so don't make the person feel they broke something.

#### UsageMeter

Shows how much of a metered allowance (credits, runs, tokens) is used and when it resets. The fill is `ink`, turns `attention` at 80% with "Running low", and turns `danger` at 100%.

- Always show when it resets. A limit without a reset time feels permanent.
- Warn at 80%, before people are blocked. Offer the upgrade action only from then on.
- Use the product's own unit ("runs", "credits"), never "tokens" unless the audience is developers.

## Choosing a component

| The product needs to… | Use |
|---|---|
| Show the agent is working (under 3s / 3–30s / over 30s) | ThinkingIndicator quiet / narrated / estimated |
| Show a multi-step task | AgentRun with ToolCall rows |
| Show one tool call | ToolCall |
| Stream an answer | StreamingText inside Message |
| Back a claim with a source | Citation inline + SourceList below |
| Ask before a side effect | ApprovalCard |
| Ask the person to pick a direction | ChoicePrompt |
| Let the person set how independent an agent is | AutonomyControl |
| Confirm something the agent did on its own | ActionReceipt (with Undo when reversible) |
| Propose a change to the person's content | SuggestionBlock |
| Show who wrote a document | ProvenanceMeter (whole doc), ProvenanceBadge (one block) |
| Say the agent remembered something | MemoryNotice |
| Report a failure or a limit | AIError (`kind="limit"` for plan limits) |
| Show credits or quota | UsageMeter |
| Collect a prompt | PromptInput (with ModelPicker) |
| Rate or retry an answer | FeedbackBar |
| Suggest next steps | FollowUps |
