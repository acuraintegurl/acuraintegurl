# Tandem for Tailwind

All 18 Tandem components as typed React + Tailwind CSS v4 source files. Copy them into your app and own them, the same way shadcn/ui works. No runtime dependencies beyond React 18+.

They look and behave the same as the plain-CSS version in `design-system/project/components/`. Every component was rendered in light and dark against that version and pixel-diffed. The only differences are 1–4 anti-aliased text pixels. The same check covered hover, focus, selected and expanded states, and approve/deny.

## Install

1. Copy the `tailwind/` folder into your project, for example as `src/components/tandem/`.
2. In your main CSS file, in this order:

```css
@import url('https://fonts.googleapis.com/css2?family=Geist:wght@400;500;600&family=Geist+Mono:wght@400;500&display=swap');
@import "tailwindcss";
@import "./components/tandem/tandem.css";
```

   Tailwind v4 finds the class names automatically when the files are inside your project. If they aren't (for example in a package), add `@source "path/to/tandem";`. In Next.js you can load Geist with `next/font` and drop the first line.

3. Set the page defaults on `<body>`: `className="bg-surface text-ink font-sans text-body antialiased"`.

```tsx
import { AgentRun, ApprovalCard, ThinkingIndicator } from '@/components/tandem';

<ThinkingIndicator level="narrated" step="Reading 3 of 12 sources" elapsed={8} live />
```

Props match the plain-CSS version (see each component's README in `design-system/project/components/`). Files that use hooks start with `'use client'`, so they work in the Next.js App Router.

## Dark mode

Light by default. Dark mode turns on in any of three ways, with no other setup:

- `class="dark"` on `<html>` or any ancestor (next-themes and most Tailwind setups use this)
- `data-theme="dark"` on any ancestor
- automatically from the OS setting, unless `data-theme="light"` is set on `<html>`

`dark:` utilities follow the same switch.

## What `tandem.css` adds to Tailwind

| Utility | Tokens |
|---|---|
| `bg-*`, `text-*`, `border-*`, `ring-*`… | `surface`, `surface-raised`, `surface-sunken`, `line`, `line-strong`, `ink`, `ink-muted`, `ink-subtle`, `on-ink`, `agent`, `agent-soft`, `on-agent`, `human`, `human-soft`, `attention`, `attention-soft`, `danger`, `danger-soft`, `focus` |
| `text-*` sizes | `display` 40/44 · `title` 22/28 · `heading` 16/24 · `body` 15/24 · `small` 13/20 · `label` 12/16 · `mono` 13/20 · `mono-small` 12/16 |
| `rounded-*` | `sm` 6 · `md` 10 · `lg` 16 (use `rounded-full` for pills) |
| `shadow-pop` | Menus, popovers, source cards |
| `font-sans`, `font-mono` | Geist, Geist Mono |
| `animate-td-spin`, `animate-td-pulse`, `animate-td-blink` | Always used with `motion-safe:` |

Spacing uses Tailwind's default 4px scale. Tandem `space-1…7` (4, 8, 12, 16, 24, 32, 48) maps to `1, 2, 3, 4, 6, 8, 12`.

**Rebranding:** override the raw `--td-*` variables after the import, for example `:root { --td-agent: #3b5bdb; --td-agent-soft: #e7ecff; }`, and the same for `.dark`. Keep the provenance shapes (agent circle, human diamond) when you change hues, and re-check contrast.

## Files

```
tandem.css               generated from tokens.json by scripts/build-tailwind.js (do not edit)
index.ts                 everything below, re-exported
adapters/ai-sdk.tsx      AIThread, AIMessage, AIToolApproval, toToolCall, toAgentSteps, toSources
lib/utils.tsx            cn, Icon (16 icons), Spinner, Dots, useElapsed, formatElapsed, focusRing
components/
  button.tsx             Button, IconButton, buttonClass()
  badge.tsx              Badge, ProvenanceBadge, Mark
  thinking-indicator.tsx ThinkingIndicator, ProgressTrack
  streaming-text.tsx     StreamingText
  tool-call.tsx          ToolCall
  agent-run.tsx          AgentRun
  citation.tsx           Citation, SourceList
  model-picker.tsx       ModelPicker, chipClass
  prompt-input.tsx       PromptInput
  card.tsx               card recipe, AgentAvatar (for your own agent cards)
  approval-card.tsx      ApprovalCard
  choice-prompt.tsx      ChoicePrompt
  message.tsx            Message, Disclaimer
  feedback-bar.tsx       FeedbackBar
  follow-ups.tsx         FollowUps
  ai-error.tsx           AIError
  usage-meter.tsx        UsageMeter
```

## Using it with the Vercel AI SDK

`adapters/ai-sdk.tsx` renders `useChat()` messages with Tandem. It works with AI SDK v5, v6 and v7 `UIMessage` objects (type-checked against all three) and does not depend on the `ai` package.

```tsx
import { useChat } from '@ai-sdk/react';
import { AIThread, type ToolPresentations } from '@/components/tandem/adapters/ai-sdk';
import { PromptInput, FeedbackBar } from '@/components/tandem';

const tools: ToolPresentations = {
  searchWeb: { label: 'Search the web', args: (i) => `"${i.query}"` },
  sendEmail: { label: 'Send the email', approval: (i) => ({ title: `Email ${i.to.length} people?`, risk: 'high', target: i.to.join(', '), preview: i.body }) },
};

export function Chat() {
  const { messages, status, error, sendMessage, stop, regenerate, addToolApprovalResponse } = useChat();
  return (
    <>
      <AIThread messages={messages} status={status} error={error} tools={tools}
        onApprovalResponse={addToolApprovalResponse} onRetry={() => regenerate()}
        runTitle={() => 'Working on it'} footer={(m, done) => (done ? <FeedbackBar /> : null)} />
      <PromptInput busy={status === 'submitted' || status === 'streaming'} onSubmit={(text) => sendMessage({ text })} onStop={stop} />
    </>
  );
}
```

| AI SDK part | Tandem |
|---|---|
| `text` (streaming / done) | StreamingText with caret, then plain text |
| `reasoning` | Narrated ThinkingIndicator while streaming, then a "Show reasoning" disclosure |
| `tool-*` / `dynamic-tool`: input-streaming, input-available | ToolCall, running |
| `approval-requested` | ApprovalCard with your copy and risk level, wired to `addToolApprovalResponse` |
| `approval-responded`, `output-denied` | ToolCall; a denial reads as your decision, not a failure |
| `output-available` / `output-error` | ToolCall, done or failed, with output to expand |
| `source-url`, `source-document` | SourceList |
| `step-start` | Step boundaries when you pass `runTitle`: tools grouped into an AgentRun |
| `file` | Attachment chip |
| `data-*` | Your `renderData` |
| status `submitted` / `error` | Quiet ThinkingIndicator / AIError with what finished and Try again |

Two rules are built in. A tool error the agent recovered from stays visible on its row, but doesn't fail the run. A step the person denied reads as done, with "You denied this" as its detail. `toToolCall`, `toAgentSteps`, `toSources` and `AIToolApproval` are exported, so you can build your own layouts.

See it running: `examples/ai-sdk-chat.html` (source: `examples/ai-sdk-chat.tsx`). It streams the same message parts as a real agent run.

## Example screens

`examples/` holds three full screens built only from these components and Tailwind utilities. Copy them as starting points:

- `draft-review.tsx`: co-writing a document. Provenance on every paragraph, a provenance meter, streamed suggestions with accept or reject, a choice prompt, and a source check.
- `ai-sdk-chat.tsx`: the AI SDK adapter end to end. Reasoning, tool calls, a recovered tool error, an approval you can grant or deny, sources, and a model error with retry.
- `agent-inbox.tsx`: a team's background agents. Approvals by risk, live runs that can be stopped, an estimated long task, failures that keep finished work, and credit limits.

Both use `[&>section]:max-w-none` on their containers to let cards fill a column. That's the pattern to use when a component's default max width is too narrow for your layout. Built versions are in the repo's `examples/` folder (`npm run build:examples`).

**Differences from the plain-CSS version:**

- Button has a `danger` variant. Use it in place of the `td-btn-danger` class.
- `cn()` only joins class names. If you pass a `className` that conflicts with a built-in class (for example a second `bg-*`), swap `cn` for `twMerge(clsx(...))`.
- `ChoicePrompt` uses `useId` for its radio group name, so it is safe with server rendering.

This folder is part of the Pro and Team tiers. See `docs/license-draft.md`.
