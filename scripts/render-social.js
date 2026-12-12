#!/usr/bin/env node
// Renders 1080×1350 social images (LinkedIn/Instagram portrait) from live Tandem components.
// Run: node scripts/build-site.js && node scripts/render-social.js   (needs Playwright)
const path = require('path');
const fs = require('fs');
const { chromium } = require('playwright');
const root = path.join(__dirname, '..');
const outDir = path.join(root, 'marketing', 'images');
fs.mkdirSync(outDir, { recursive: true });

const head = `<link rel="stylesheet" href="${root}/site/tokens.css"><link rel="stylesheet" href="${root}/site/tandem.css">
<style>
  body { margin:0; width:1080px; height:1350px; background:var(--surface); font-family:var(--font-sans); }
  .slide { box-sizing:border-box; width:1080px; height:1350px; padding:96px 88px; display:flex; flex-direction:column; gap:48px; }
  .kicker { font-size:24px; font-weight:500; color:var(--agent); display:flex; gap:12px; align-items:center; }
  .kicker i { width:14px; height:14px; border-radius:99px; background:var(--agent); }
  h1 { font-size:76px; line-height:80px; letter-spacing:-0.035em; margin:0; font-weight:600; color:var(--ink); }
  .stage { zoom:1.75; display:flex; flex-direction:column; gap:16px; }
  .label { font-size:22px; font-weight:600; color:var(--ink-muted); text-transform:uppercase; letter-spacing:.06em; margin:0 0 -32px; }
  .bad { font-size:26px; color:var(--ink-subtle); padding:40px; border:2px dashed var(--line-strong); border-radius:24px; text-align:center; }
  .foot { margin-top:auto; display:flex; justify-content:space-between; font-size:24px; color:var(--ink-muted); }
  .foot b { color:var(--ink); }
</style>
<script src="${root}/site/vendor/react.production.min.js"></script><script src="${root}/site/vendor/react-dom.production.min.js"></script><script src="${root}/site/tandem.js"></script>`;

const foot = `<div class="foot"><span><b>Tandem</b> · AI-first design system</span><span>Free sample → link in comments</span></div>`;
const slides = {
  'w1-mon-thinking': { title: '“Thinking…” is a bug, not a state.', body: `<p class="label">What most AI products show</p><div class="bad">Thinking…</div><p class="label">Escalate as the wait grows</p><div class="stage" id="s"></div>`,
    js: `h(React.Fragment,null,h(T.ThinkingIndicator,{level:'quiet'}),h(T.ThinkingIndicator,{level:'narrated',label:'Searching',step:'Reading 12 sources',elapsed:7}),h(T.ThinkingIndicator,{level:'estimated',label:'Deep research',eta:'about 3 min left',progress:0.42,step:'Comparing 30 sources',onCancel:function(){}}))` },
  'w1-wed-provenance': { title: 'Your AI product can’t answer: who wrote this?', body: `<div class="stage" id="s"></div>`,
    js: `h(React.Fragment,null,h('div',{className:'td-row'},h(T.ProvenanceBadge,{kind:'generated'}),h(T.ProvenanceBadge,{kind:'suggested'})),h('div',{className:'td-row'},h(T.ProvenanceBadge,{kind:'edited'}),h(T.ProvenanceBadge,{kind:'human'})),h('p',{style:{fontSize:15,color:'var(--ink-muted)',margin:'8px 0 0',maxWidth:340}},'Agent = circle. Human = diamond. Shape as well as colour, so it works for everyone.'))` },
  'w2-mon-approval': { title: 'Approvals should show the action, not the intent.', body: `<div class="stage" id="s"></div>`,
    js: `h(T.ApprovalCard,{title:'Send the follow-up email to 14 attendees?',description:'Drafted from the meeting notes. Sends from your address.',risk:'high',action:{tool:'gmail.send',target:'14 recipients',preview:'Subject: Notes and next steps from Tuesday'},onApprove:function(){},onDeny:function(){},onEdit:function(){}})` },
  'w3-mon-error': { title: '“An error occurred. Retry.” is not an error message.', body: `<div class="stage" id="s"></div>`,
    js: `h(T.AIError,{title:'Stopped at step 3 of 5',reason:'q3-report.pdf is password-protected, so I could not read the revenue table.',completed:['Found 5 competitors','Collected 5 pricing pages'],failedStep:'Read revenue table',primaryLabel:'Retry from step 3',secondaryLabel:'Upload another file'})` },
};

(async () => {
  const browser = await chromium.launch();
  for (const [name, s] of Object.entries(slides)) {
    const page = await browser.newPage({ viewport: { width: 1080, height: 1350 }, deviceScaleFactor: 1 });
    const tmp = path.join(root, 'site', '.social-tmp.html');
    fs.writeFileSync(tmp, `<!doctype html><html><head><meta charset="utf-8">${head}</head><body><div class="slide"><div class="kicker"><i></i>AI UX patterns</div><h1>${s.title}</h1>${s.body}${foot}</div>
      <script>var T=window.Tandem,h=React.createElement;ReactDOM.createRoot(document.getElementById('s')).render(${s.js});</script></body></html>`);
    await page.goto('file://' + tmp);
    fs.unlinkSync(tmp);
    await page.waitForTimeout(300);
    await page.screenshot({ path: path.join(outDir, name + '.png') });
    console.log('marketing/images/' + name + '.png');
    await page.close();
  }
  await browser.close();
})();
