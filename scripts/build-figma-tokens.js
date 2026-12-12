#!/usr/bin/env node
// Exports design-system/project/tokens.json as W3C design-token (DTCG) JSON files for Figma:
// one file per colour mode plus one for the mode-independent tokens. Import them as Figma
// variables (one "Color" collection with Light and Dark modes; "Space" and "Radius" collections).
// Run: node scripts/build-figma-tokens.js
const fs = require('fs');
const path = require('path');
const root = path.join(__dirname, '..');
const t = JSON.parse(fs.readFileSync(path.join(root, 'design-system', 'project', 'tokens.json'), 'utf8'));
const out = path.join(root, 'design-system', 'figma');
fs.mkdirSync(out, { recursive: true });

const themes = t.color.themes.map((x) => x.id);
const pick = (v, th) => (typeof v === 'string' ? v : v[th] || v[themes[0]]);
const px = (v) => ({ value: parseFloat(v), unit: 'px' });

function parseShadow(str) {
  return str.split(/,(?![^(]*\))/).map((s) => {
    const color = /rgba?\([^)]*\)|#[0-9a-f]{3,8}/i.exec(s)[0];
    const n = s.replace(color, '').trim().split(/\s+/).map(parseFloat);
    return { color, offsetX: px(n[0]), offsetY: px(n[1]), blur: px(n[2]), spread: px(n[3] || 0) };
  });
}

for (const th of themes) {
  const doc = { color: {}, shadow: {} };
  for (const tok of t.color.tokens) doc.color[tok.name] = { $type: 'color', $value: pick(tok.value, th), $description: tok.usage };
  for (const tok of (t.shadow && t.shadow.tokens) || []) doc.shadow[tok.name] = { $type: 'shadow', $value: parseShadow(pick(tok.value, th)), $description: tok.usage };
  fs.writeFileSync(path.join(out, `color.${th}.tokens.json`), JSON.stringify(doc, null, 2) + '\n');
}

const fam = (key) => t.type.families[key].split(',')[0].replace(/"/g, '').trim();
const global = { space: {}, radius: {}, font: {}, typography: {} };
for (const tok of t.spacing.tokens) global.space[tok.name] = { $type: 'dimension', $value: px(tok.value), $description: tok.usage };
for (const tok of t.radius.tokens) global.radius[tok.name] = { $type: 'dimension', $value: px(tok.value), $description: tok.usage };
for (const key of Object.keys(t.type.families)) global.font[key] = { $type: 'fontFamily', $value: fam(key) };
for (const g of t.type.groups) for (const s of g.styles) {
  global.typography[s.name] = {
    $type: 'typography',
    $value: { fontFamily: `{font.${s.family || g.family}}`, fontSize: px(s.fontSize), lineHeight: parseFloat(s.lineHeight) / parseFloat(s.fontSize), fontWeight: s.fontWeight, letterSpacing: s.letterSpacing ? { value: parseFloat(s.letterSpacing), unit: 'em' } : px(0) },
    $description: `${g.name} · ${s.fontSize}/${s.lineHeight} · ${s.usage}`,
  };
}
fs.writeFileSync(path.join(out, 'global.tokens.json'), JSON.stringify(global, null, 2) + '\n');
console.log('design-system/figma/: ' + themes.map((th) => `color.${th}.tokens.json`).join(', ') + ', global.tokens.json');
