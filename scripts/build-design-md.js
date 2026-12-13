#!/usr/bin/env node
// Builds DESIGN.md: one file an AI coding agent (Claude Code, Cursor, v0, Copilot) reads before it
// builds UI with Tandem. Generated from tokens.json, the brand book and every component's guidelines,
// so it never drifts from the system. Also writes llms.txt (an index for agents) at the repo root.
// Run: node scripts/build-design-md.js
const fs = require('fs');
const path = require('path');
const root = path.join(__dirname, '..');
const ds = path.join(root, 'design-system', 'project');
const t = JSON.parse(fs.readFileSync(path.join(ds, 'tokens.json'), 'utf8'));
const book = fs.readFileSync(path.join(ds, 'README.md'), 'utf8');
const section = (h) => { const m = new RegExp(`## ${h}\\n([\\s\\S]*?)(?=\\n## )`).exec(book); return m ? m[1].trim() : ''; };

// Group order and membership, from the brand book's component table.
const groups = [...book.matchAll(/^\| ([A-Z][\w ]+) \| ([A-Z][\w, ]+) \|$/gm)]
  .filter((m) => m[1] !== 'Group' && m[1] !== 'Token')
  .map((m) => ({ group: m[1], names: m[2].split(',').map((s) => s.trim()) }));
const all = groups.flatMap((g) => g.names);

const guide = (name) => {
  const f = path.join(ds, 'components', name, 'README.md');
  return fs.existsSync(f) ? fs.readFileSync(f, 'utf8').replace(/^# .*\n+/, '').trim() : '';
};
const colorRows = t.color.tokens.map((c) => `| \`${c.name}\` | ${c.value.light} | ${c.value.dark} | ${c.usage || ''} |`).join('\n');
const typeRows = t.type.groups.flatMap((g) => g.styles).map((s) => `| \`${s.name}\` | ${s.fontSize}/${s.lineHeight} ${s.fontWeight}${s.letterSpacing && s.letterSpacing !== '0' ? ` ${s.letterSpacing}` : ''} | ${s.usage || ''} |`).join('\n');
const tw = { 'space-1': '1', 'space-2': '2', 'space-3': '3', 'space-4': '4', 'space-5': '6', 'space-6': '8', 'space-7': '12' };

const md = `---
name: Tandem
description: AI-first design system for products where people and AI agents work together.
version: ${t.version || 1}
components: ${all.length}
---

# DESIGN.md: Tandem

> For AI coding agents. Read this before you build or change any UI in this project. It's generated from \`design-system/project/\` by \`scripts/build-design-md.js\`; don't edit it by hand.

## Hard rules

1. **Use Tandem components for every AI moment.** Don't hand-roll thinking states, tool rows, approvals, citations, errors or usage bars. The component list is below. If none fits, compose from them and follow the rules here.
2. **Anything with side effects asks first.** Sending, posting, paying, deleting and contacting people go through \`ApprovalCard\`, showing the literal payload (recipients, amounts, text), not a summary. Risk: \`low\` = reversible and private, \`medium\` = changes shared data, \`high\` = irreversible, money or external people. Never offer "Always allow" for \`high\`.
3. **Mark who made what.** AI output carries \`agent\` marks (circle); the person's writing carries \`human\` marks (diamond). AI changes to a person's content start as \`SuggestionBlock\` and become AI-generated only when accepted. Never present AI text as the person's.
4. **Show the work.** Past 3 seconds, a wait narrates what it's doing (\`ThinkingIndicator level="narrated"\`). Past 30 seconds it gives an estimate and a Cancel button (\`level="estimated"\`). Multi-step work is an \`AgentRun\` with a Stop button.
5. **Fail specifically and keep progress.** Errors use \`AIError\` with the real cause in one sentence, the completed steps kept, and "Retry from step N". Never write "Something went wrong" on its own.
6. **Colour means something.** \`agent\` = AI, \`human\` = the person, \`attention\` = needs the person, \`danger\` = failed or destructive. Never use them as decoration or brand colour. The primary button is \`ink\`.
7. **No sparkle icons.** The AI is marked by the \`agent\` colour and the disc avatar.
8. **Accessible by default.** Keep each component's \`role\`, \`aria-live\` and labels. Every loop stops under \`prefers-reduced-motion\`. Don't put \`ink-subtle\` on text people must read.

## Voice

${section('Voice')}

## Tokens

### Colour (light / dark)

| Token | Light | Dark | Use |
|---|---|---|---|
${colorRows}

Tailwind: \`bg-{token}\`, \`text-{token}\`, \`border-{token}\` (for example \`bg-agent-soft text-agent\`). Plain CSS: \`var(--{token})\`. Dark mode: \`class="dark"\` or \`data-theme="dark"\` on an ancestor, or automatic from the OS.

### Type

Families: sans \`${t.type.families.sans.split(',')[0]}\`, mono \`${t.type.families.mono.split(',')[0]}\`. Use mono only for text the machine produced verbatim: tool calls, output, ids and timers.

| Style | Size/line weight | Use |
|---|---|---|
${typeRows}

Tailwind: \`text-display\`, \`text-title\`, \`text-heading\`, \`text-body\`, \`text-small\`, \`text-label\`, \`text-mono\`, \`text-mono-small\`.

### Space, radius, shadow

| Token | Value | Tailwind |
|---|---|---|
${t.spacing.tokens.map((s) => `| \`${s.name}\` | ${s.value} | \`p-${tw[s.name]}\`, \`gap-${tw[s.name]}\` |`).join('\n')}
${t.radius.tokens.map((r) => `| \`${r.name}\` | ${r.value} | \`${r.name === 'radius-pill' ? 'rounded-full' : 'rounded-' + r.name.slice(7)}\` |`).join('\n')}
| \`shadow-pop\` | menus and popovers only | \`shadow-pop\` |

Cards at rest have a 1px \`line\` border and no shadow.

## Components

Import from the Tailwind folder (\`@/components/tandem\`) or use \`window.Tandem\` with the plain-CSS bundle. Props are typed in \`index.d.ts\`. For the Vercel AI SDK, render \`useChat()\` messages with \`AIThread\` from \`adapters/ai-sdk\`. Don't map message parts by hand.

${groups.map((g) => `### ${g.group}\n\n${g.names.map((n) => `#### ${n}\n\n${guide(n)}`).join('\n\n')}`).join('\n\n')}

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
| Report a failure or a limit | AIError (\`kind="limit"\` for plan limits) |
| Show credits or quota | UsageMeter |
| Collect a prompt | PromptInput (with ModelPicker) |
| Rate or retry an answer | FeedbackBar |
| Suggest next steps | FollowUps |
`;
fs.writeFileSync(path.join(root, 'DESIGN.md'), md);
fs.writeFileSync(path.join(root, 'tailwind', 'DESIGN.md'), md);

const llms = `# Tandem

> AI-first design system: ${all.length} components, tokens and usage rules for thinking states, agent runs, tool calls, approvals, citations, provenance, autonomy, memory, errors and limits. Plain CSS + React, Tailwind v4 + typed React, Vercel AI SDK adapter, Figma build guide.

## For agents building UI
- [DESIGN.md](DESIGN.md): hard rules, tokens, every component's guidelines and a chooser table. Read this first.
- [Tailwind components](tailwind/README.md): install, theming, AI SDK adapter.
- [Component props](design-system/project/components/index.d.ts)

## Examples
- [Agent workspace](examples/agent-workspace.html)
- [Draft review](examples/draft-review.html): co-writing with provenance.
- [Agent inbox](examples/agent-inbox.html): approvals, runs, failures, autonomy, receipts.
- [AI SDK chat](examples/ai-sdk-chat.html): useChat() rendered with Tandem.

## Design
- [Brand book](design-system/project/README.md)
- [Figma build guide](docs/figma-build-guide.md)
- [Research](docs/research.md)
`;
fs.writeFileSync(path.join(root, 'llms.txt'), llms);
console.log(`DESIGN.md (${all.length} components, ${md.length} chars) and llms.txt written`);
