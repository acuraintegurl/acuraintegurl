#!/usr/bin/env node
// Compiles design-system/project/tokens.json into site/tokens.css and copies the
// component bundle into site/, so the landing page always matches the design system.
// Run: node scripts/build-site.js
const fs = require('fs');
const path = require('path');

const root = path.join(__dirname, '..');
const ds = path.join(root, 'design-system', 'project');
const out = path.join(root, 'site');
const tokens = JSON.parse(fs.readFileSync(path.join(ds, 'tokens.json'), 'utf8'));

const themes = tokens.color.themes.map((t) => t.id);
const pick = (v, th) => (typeof v === 'string' ? v : v[th] || v[themes[0]]);
let css = '/* Tandem — generated from design-system/project/tokens.json by scripts/build-site.js. Do not edit. */\n';
themes.forEach((th, i) => {
  const sel = i === 0 ? `:root, [data-theme="${th}"]` : `[data-theme="${th}"]`;
  const lines = [...tokens.color.tokens, ...((tokens.shadow && tokens.shadow.tokens) || [])].map((t) => `  --${t.name}: ${pick(t.value, th)};`);
  css += `${sel} {\n${lines.join('\n')}\n}\n`;
});
// Follow the visitor's OS preference unless a theme is set explicitly.
const dark = [...tokens.color.tokens, ...((tokens.shadow && tokens.shadow.tokens) || [])].map((t) => `    --${t.name}: ${pick(t.value, 'dark')};`);
css += `@media (prefers-color-scheme: dark) {\n  :root:not([data-theme="light"]) {\n${dark.join('\n')}\n  }\n}\n`;
const rest = [...tokens.spacing.tokens, ...tokens.radius.tokens].map((t) => `  --${t.name}: ${t.value};`);
const fams = Object.entries(tokens.type.families).map(([k, v]) => `  --font-${k}: ${v};`);
css += `:root {\n${rest.join('\n')}\n${fams.join('\n')}\n}\n`;

fs.writeFileSync(path.join(out, 'tokens.css'), css);
fs.copyFileSync(path.join(ds, 'components', 'bundle.css'), path.join(out, 'tandem.css'));
fs.copyFileSync(path.join(ds, 'components', 'bundle.js'), path.join(out, 'tandem.js'));
console.log('site/tokens.css, site/tandem.css, site/tandem.js updated');
