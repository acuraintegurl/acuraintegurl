#!/usr/bin/env node
// Builds the free sample (the lead magnet): 11 components, tokens, guidelines and a demo page,
// as dist/tandem-sample/ and dist/tandem-sample.zip. Run: node scripts/build-site.js && node scripts/build-sample.js
const fs = require('fs');
const path = require('path');
const { execFileSync } = require('child_process');

const root = path.join(__dirname, '..');
const ds = path.join(root, 'design-system', 'project');
const out = path.join(root, 'dist', 'tandem-sample');
const SAMPLE = ['Button', 'Badge', 'ProvenanceBadge', 'ThinkingIndicator', 'AgentRun', 'ToolCall', 'Citation', 'SourceList', 'ApprovalCard', 'AIError', 'ActionReceipt'];

fs.rmSync(path.join(root, 'dist'), { recursive: true, force: true });
fs.mkdirSync(path.join(out, 'guidelines'), { recursive: true });
fs.mkdirSync(path.join(out, 'vendor'), { recursive: true });

// Bundle: same code, but only the sample components are exported.
let js = fs.readFileSync(path.join(ds, 'components', 'bundle.js'), 'utf8');
const exportStart = js.indexOf('Object.assign(Tandem, {');
const exportEnd = js.indexOf('});', exportStart) + 3;
if (exportStart < 0) throw new Error('export block not found in bundle.js');
js = js.slice(0, exportStart) + 'Object.assign(Tandem, { ' + SAMPLE.map((n) => `${n}: ${n}`).join(', ') + ', Icon: Icon });' + js.slice(exportEnd);
// Strip the source of every section whose components are all outside the sample, so the paid
// components are not shipped in the free zip (unexported code can still be read and re-exported).
const sectionRe = /\n  \/\* ---------- ([^*]+?) ---------- \*\/\n/g;
const marks = [...js.matchAll(sectionRe)].map((m) => ({ at: m.index, names: m[1].split('/').map((x) => x.trim()) }));
const tail = js.indexOf('\n  var Tandem = window.Tandem');
if (!marks.length || tail < 0) throw new Error('section markers not found in bundle.js');
for (let i = marks.length - 1; i >= 0; i--) {
  if (marks[i].names.some((n) => SAMPLE.includes(n))) continue;
  const end = i + 1 < marks.length ? marks[i + 1].at : js.indexOf('\n  var Tandem = window.Tandem');
  js = js.slice(0, marks[i].at) + js.slice(end);
}
js = js.replace(/^\/\* @ds-bundle:.*\*\/\n/, `/* Tandem free sample — ${SAMPLE.length} components. Full kit: Core, Pro and Team licences. */\n`);
fs.writeFileSync(path.join(out, 'tandem.js'), js);
fs.copyFileSync(path.join(root, 'site', 'tokens.css'), path.join(out, 'tokens.css'));
fs.copyFileSync(path.join(ds, 'components', 'bundle.css'), path.join(out, 'tandem.css'));
for (const f of ['react.production.min.js', 'react-dom.production.min.js', 'LICENSE-react.txt']) fs.copyFileSync(path.join(root, 'site', 'vendor', f), path.join(out, 'vendor', f));

// Guidelines.
fs.copyFileSync(path.join(ds, 'README.md'), path.join(out, 'guidelines', '00-principles-and-foundations.md'));
SAMPLE.forEach((n, i) => fs.copyFileSync(path.join(ds, 'components', n, 'README.md'), path.join(out, 'guidelines', `${String(i + 1).padStart(2, '0')}-${n}.md`)));

// Demo page: reuse each component's own preview script.
const sections = SAMPLE.map((n) => {
  const src = fs.readFileSync(path.join(ds, 'components', n, 'preview.html'), 'utf8');
  const code = /ReactDOM\.createRoot\(document\.getElementById\('root'\)\)\.render\(([\s\S]*)\);\s*<\/script>/.exec(src)[1];
  return { n, code: code.trim() };
});
const demo = `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>Tandem free sample</title>
<link rel="stylesheet" href="tokens.css"><link rel="stylesheet" href="tandem.css">
<style>
  main { max-width: 760px; margin: 0 auto; padding: 48px 24px; }
  h1 { font-size: 32px; line-height: 38px; letter-spacing: -0.02em; margin: 0 0 8px; }
  .intro { color: var(--ink-muted); margin: 0 0 40px; }
  main > section { border-top: 1px solid var(--line); padding: 24px 0 32px; }
  h2 { font-size: 16px; margin: 0 0 16px; font-family: var(--font-mono); font-weight: 500; }
  .toggle { position: fixed; top: 16px; right: 16px; }
</style></head>
<body><main>
<h1>Tandem: free sample</h1>
<p class="intro">${SAMPLE.length} AI-pattern components. Usage rules are in <code>guidelines/</code>. Toggle the theme with the button in the corner.</p>
${sections.map((s) => `<section><h2>${s.n}</h2><div id="c-${s.n}"></div></section>`).join('\n')}
</main>
<button class="td-btn td-btn-sm toggle" type="button" onclick="var d=document.documentElement;d.dataset.theme=d.dataset.theme==='dark'?'light':'dark'">Toggle theme</button>
<script src="vendor/react.production.min.js"></script><script src="vendor/react-dom.production.min.js"></script><script src="tandem.js"></script>
<script>
  var T = window.Tandem, h = React.createElement;
${sections.map((s) => `  ReactDOM.createRoot(document.getElementById('c-${s.n}')).render(${s.code});`).join('\n')}
</script></body></html>
`;
fs.writeFileSync(path.join(out, 'demo.html'), demo);

fs.writeFileSync(path.join(out, 'README.md'), `# Tandem: free sample

Thanks for downloading. This is a working slice of Tandem, the AI-first design system.

## What's inside

- \`demo.html\`: open it in a browser to see all ${SAMPLE.length} components live, in light and dark.
- \`tokens.css\`: the colour, type, spacing and radius tokens as CSS custom properties.
- \`tandem.css\` + \`tandem.js\`: the components (React 18, exposed on \`window.Tandem\`).
- \`guidelines/\`: principles, foundations and usage rules for each component.

Components: ${SAMPLE.join(', ')}.

## Use it in a page

\`\`\`html
<link rel="stylesheet" href="tokens.css">
<link rel="stylesheet" href="tandem.css">
<script src="vendor/react.production.min.js"></script>
<script src="vendor/react-dom.production.min.js"></script>
<script src="tandem.js"></script>
<div id="app"></div>
<script>
  var T = window.Tandem, h = React.createElement;
  ReactDOM.createRoot(document.getElementById('app')).render(
    h(T.ThinkingIndicator, { level: 'narrated', label: 'Searching', step: 'Reading 12 sources', live: true })
  );
</script>
\`\`\`

To match your brand, override the tokens (\`--agent\`, \`--human\`, \`--ink\`, \`--surface\`…) after \`tokens.css\`.

## The full kit

The full kit adds PromptInput, ModelPicker, ChoicePrompt, Message, StreamingText, FeedbackBar, FollowUps and UsageMeter, plus the Figma library, a Tailwind version and example screens.

## Licence

Free for personal and commercial projects. Don't resell or redistribute the sample itself. React is MIT-licensed (see \`vendor/\`).
`);

execFileSync('python3', ['-c', `import shutil; shutil.make_archive(${JSON.stringify(path.join(root, 'dist', 'tandem-sample'))}, 'zip', ${JSON.stringify(path.join(root, 'dist'))}, 'tandem-sample')`]);
console.log('dist/tandem-sample/ and dist/tandem-sample.zip built (' + SAMPLE.length + ' components)');
