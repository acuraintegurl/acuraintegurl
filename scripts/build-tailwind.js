#!/usr/bin/env node
// Generates tailwind/tandem.css (Tailwind v4) from design-system/project/tokens.json.
// Raw tokens are emitted as --td-* custom properties per theme; @theme inline maps them to
// Tailwind utilities (bg-surface, text-ink-muted, border-line-strong, rounded-lg, shadow-pop…).
// Run: node scripts/build-tailwind.js
const fs = require('fs');
const path = require('path');
const root = path.join(__dirname, '..');
const t = JSON.parse(fs.readFileSync(path.join(root, 'design-system', 'project', 'tokens.json'), 'utf8'));

const themes = t.color.themes.map((x) => x.id);
const pick = (v, th) => (typeof v === 'string' ? v : v[th] || v[themes[0]]);
const themed = [...t.color.tokens, ...((t.shadow && t.shadow.tokens) || [])];
const decls = (th, indent) => themed.map((tok) => `${indent}--td-${tok.name}: ${pick(tok.value, th)};`).join('\n');

const styles = {};
for (const g of t.type.groups) for (const s of g.styles) styles[s.name] = s;

let css = `/* Tandem for Tailwind v4 — generated from design-system/project/tokens.json by scripts/build-tailwind.js. Do not edit by hand.
   Usage (in your main CSS, in this order):
     @import url('https://fonts.googleapis.com/css2?family=Geist:wght@400;500;600&family=Geist+Mono:wght@400;500&display=swap');
     @import "tailwindcss";
     @import "./tandem.css";
     @source "./";   (wherever the Tandem .tsx files live, if Tailwind would not already scan them)
   Or load Geist with next/font or a <link>; the font stacks fall back to Inter and system-ui.
   Theme: light by default; dark with class="dark" or data-theme="dark" on any ancestor, or automatically
   from the OS unless data-theme="light" is set. Rebrand by overriding --td-* tokens after this file. */

@custom-variant dark (&:where(.dark, .dark *, [data-theme="dark"], [data-theme="dark"] *));

:root, [data-theme="light"] {
${decls('light', '  ')}
}
.dark, [data-theme="dark"] {
${decls('dark', '  ')}
}
@media (prefers-color-scheme: dark) {
  :root:not([data-theme="light"]):not(.light) {
${decls('dark', '    ')}
  }
}

@theme inline {
${t.color.tokens.map((tok) => `  --color-${tok.name}: var(--td-${tok.name});`).join('\n')}
${((t.shadow && t.shadow.tokens) || []).map((tok) => `  --shadow-${tok.name.replace(/^shadow-/, '')}: var(--td-${tok.name});`).join('\n')}
}

@theme {
  --font-sans: ${t.type.families.sans};
  --font-mono: ${t.type.families.mono};
${t.radius.tokens.filter((r) => r.name !== 'radius-pill').map((r) => `  --${r.name}: ${r.value};`).join('\n')}
${['display', 'title', 'heading', 'body', 'small', 'label'].filter((n) => styles[n]).map((n) => `  --text-${n}: ${styles[n].fontSize};\n  --text-${n}--line-height: ${styles[n].lineHeight};`).join('\n')}
  --text-mono: ${styles.mono.fontSize};
  --text-mono--line-height: ${styles.mono.lineHeight};
  --text-mono-small: ${styles['mono-small'].fontSize};
  --text-mono-small--line-height: ${styles['mono-small'].lineHeight};

  --animate-td-spin: td-spin 0.8s linear infinite;
  --animate-td-pulse: td-pulse 1.2s ease-in-out infinite;
  --animate-td-blink: td-blink 1s steps(1) infinite;

  @keyframes td-spin { to { transform: rotate(360deg); } }
  @keyframes td-pulse { 0%, 80%, 100% { opacity: 0.25; transform: translateY(0); } 40% { opacity: 1; transform: translateY(-2px); } }
  @keyframes td-blink { 50% { opacity: 0; } }
}

/* Spacing: Tailwind's default 4px step already matches Tandem —
   space-1 = 1 · space-2 = 2 · space-3 = 3 · space-4 = 4 · space-5 = 6 · space-6 = 8 · space-7 = 12. */
`;

fs.mkdirSync(path.join(root, 'tailwind'), { recursive: true });
fs.writeFileSync(path.join(root, 'tailwind', 'tandem.css'), css);
console.log('tailwind/tandem.css written');
