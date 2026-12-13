#!/usr/bin/env node
// Builds the Tailwind example screens in tailwind/examples/ into static pages in examples/,
// so they can be opened in a browser or served by GitHub Pages with no build step.
// React comes from the vendored UMD files in site/vendor (shared with the landing page).
// Run: npm install && node scripts/build-tailwind-examples.js
const fs = require('fs');
const path = require('path');
const { execFileSync } = require('child_process');
const esbuild = require('esbuild');

const root = path.join(__dirname, '..');
const out = path.join(root, 'examples', 'tw');
const SCREENS = [
  { file: 'draft-review', name: 'DraftReview', title: 'Draft review — a Tandem example screen (Tailwind)' },
  { file: 'agent-inbox', name: 'AgentInbox', title: 'Agent inbox — a Tandem example screen (Tailwind)' },
  { file: 'ai-sdk-chat', name: 'AISDKChat', title: 'AI SDK chat — Tandem rendering useChat() messages (Tailwind)' },
];

// Map react / react-dom to the UMD globals.
const globals = {
  name: 'umd-globals',
  setup(b) {
    b.onResolve({ filter: /^react(-dom\/client)?$/ }, (a) => ({ path: a.path, namespace: 'g' }));
    b.onLoad({ filter: /.*/, namespace: 'g' }, (a) => ({ contents: `module.exports = window.${a.path === 'react' ? 'React' : 'ReactDOM'};`, loader: 'js' }));
  },
};

fs.mkdirSync(out, { recursive: true });
(async () => {
  for (const s of SCREENS) {
    await esbuild.build({
      stdin: {
        contents: `import { mount } from './mount'; import { ${s.name} } from './${s.file}'; mount(${s.name});`,
        resolveDir: path.join(root, 'tailwind', 'examples'),
        loader: 'tsx',
      },
      bundle: true, minify: true, format: 'iife', target: 'es2019', jsx: 'transform', tsconfigRaw: { compilerOptions: { jsx: 'react' } },
      plugins: [globals], outfile: path.join(out, `${s.file}.js`), logLevel: 'warning',
      legalComments: 'none',
    });
    fs.writeFileSync(path.join(root, 'examples', `${s.file}.html`), `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${s.title}</title>
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Geist:wght@400;500;600&family=Geist+Mono:wght@400;500&display=swap">
  <link rel="stylesheet" href="tw/examples.css">
</head>
<body>
  <!-- Source: tailwind/examples/${s.file}.tsx. Built by scripts/build-tailwind-examples.js. -->
  <div id="app"></div>
  <script src="../site/vendor/react.production.min.js"></script>
  <script src="../site/vendor/react-dom.production.min.js"></script>
  <script src="tw/${s.file}.js"></script>
</body>
</html>
`);
  }
  const cli = path.join(root, 'node_modules', '.bin', 'tailwindcss');
  execFileSync(cli, ['-i', path.join(root, 'tailwind', 'examples', 'examples.css'), '-o', path.join(out, 'examples.css'), '--minify'], { stdio: 'ignore' });
  console.log('examples built:', SCREENS.map((s) => `examples/${s.file}.html`).join(', '));
})().catch((e) => { console.error(e); process.exit(1); });
