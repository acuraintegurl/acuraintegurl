// Mounts live Tandem components into the landing page and wires the waitlist form.
(function () {
  // ---- Waitlist -----------------------------------------------------------
  // Paste your form endpoint here (Buttondown, ConvertKit/Kit, Formspree, Lemon Squeezy, etc.).
  // It receives a POST with an `email` field. Leave empty to show a "coming soon" note.
  var WAITLIST_ENDPOINT = '';

  var form = document.querySelector('[data-waitlist]');
  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var note = form.querySelector('.join-note');
      var email = form.email.value.trim();
      if (!WAITLIST_ENDPOINT) {
        note.textContent = 'Thanks! The waitlist opens shortly. Check back soon.';
        note.classList.add('ok');
        return;
      }
      note.textContent = 'Adding you…';
      var body = new FormData(); body.append('email', email);
      fetch(WAITLIST_ENDPOINT, { method: 'POST', body: body, headers: { Accept: 'application/json' } })
        .then(function (r) { if (!r.ok) throw new Error(r.status); note.textContent = 'You are on the list. The free sample is on its way to your inbox.'; note.classList.add('ok'); form.reset(); })
        .catch(function () { note.textContent = 'That did not go through. Please try again in a moment.'; note.classList.remove('ok'); });
    });
  }

  // ---- Live components ----------------------------------------------------
  if (!window.React || !window.Tandem) return;
  var T = window.Tandem, h = React.createElement;
  function mount(id, el) { var n = document.getElementById(id); if (n) ReactDOM.createRoot(n).render(el); }

  mount('hero-demo', h(React.Fragment, null,
    h(T.AgentRun, { title: 'Competitor pricing brief', elapsed: 74, live: true, onStop: function () {}, steps: [
      { label: 'Find the five closest competitors', status: 'done', duration: '0:12' },
      { label: 'Collect public pricing pages', status: 'done', duration: '0:38', tools: [{ name: 'search_web', args: '"AI notetaker pricing 2026"', status: 'done', duration: '2.1s', output: '8 results · kept 5' }] },
      { label: 'Normalise plans to per-seat monthly', status: 'active', detail: 'Converting annual plans and regional prices' },
      { label: 'Draft the brief', status: 'pending' }] }),
    h(T.ApprovalCard, { title: 'Email the brief to 3 teammates?', description: 'Sends from your address with the brief attached.', risk: 'medium',
      action: { tool: 'gmail.send', target: 'design-team (3)' }, onApprove: function () {}, onDeny: function () {} })));

  mount('think-demo', h(React.Fragment, null,
    h(T.ThinkingIndicator, { level: 'quiet' }),
    h(T.ThinkingIndicator, { level: 'narrated', label: 'Searching', step: 'Reading 12 sources', elapsed: 6, live: true }),
    h(T.ThinkingIndicator, { level: 'estimated', label: 'Deep research', eta: 'about 3 min left', progress: 0.42, step: 'Comparing figures across 30 sources', onCancel: function () {} })));

  mount('demo-approval', h(T.ApprovalCard, { title: 'Delete 212 archived files?', description: 'They are older than 2 years and not linked from any page.', risk: 'high',
    action: { tool: 'drive.delete', target: '212 files in /Archive', preview: '2019-q1-report.pdf, 2019-q2-report.pdf, … +210 more' }, onApprove: function () {}, onDeny: function () {}, onEdit: function () {} }));

  mount('demo-cite', h('p', { style: { margin: 0 } }, 'Business tiers cluster around $20 a month',
    h(T.Citation, { n: 1, source: { domain: 'otter.ai', title: 'Otter pricing', snippet: 'Business: $20 per user per month, billed annually.' } }),
    h(T.Citation, { n: 2, source: { domain: 'fireflies.ai', title: 'Fireflies pricing', snippet: 'Business plan $19/seat/mo annually.' } }), '.'));

  mount('demo-prov', h('div', { className: 'td-row' }, h(T.ProvenanceBadge, { kind: 'generated' }), h(T.ProvenanceBadge, { kind: 'edited' }), h(T.ProvenanceBadge, { kind: 'suggested' })));

  mount('demo-error', h(T.AIError, { title: 'Stopped at step 3 of 5', reason: 'q3-report.pdf is password-protected, so I could not read the revenue table.',
    completed: ['Found 5 competitors', 'Collected 5 pricing pages'], failedStep: 'Read revenue table', primaryLabel: 'Retry from step 3', secondaryLabel: 'Upload another file' }));

  mount('demo-usage', h(T.UsageMeter, { label: 'Deep research runs', used: 9, limit: 10, unit: 'runs', resets: 'tomorrow' }));

  mount('demo-feedback', h(T.FeedbackBar, null));

  mount('demo-tool', h('div', { style: { display: 'flex', flexDirection: 'column', gap: 6 } },
    h(T.ToolCall, { name: 'search_web', args: '"pricing 2026"', status: 'done', duration: '2.1s', output: '8 results · kept 5' }),
    h(T.ToolCall, { name: 'run_code', args: 'normalise.py', status: 'running' })));

  mount('demo-follow', h(T.FollowUps, { items: ['Turn this into a one-page brief', 'Chart price per seat'] }));

  mount('demo-prompt', h(T.PromptInput, { placeholder: 'Ask about your workspace', attachments: [{ name: 'q3-report.pdf', kind: 'pdf' }],
    modes: [{ label: 'Web search', icon: 'globe', active: true }, { label: 'Deep research' }],
    models: [{ id: 'auto', name: 'Auto', badge: 'Recommended', description: 'Picks the right model for each request' }, { id: 'deep', name: 'Deep', description: 'Slower; best for long documents' }, { id: 'fast', name: 'Fast', description: 'Quick everyday answers' }], model: 'auto' }));
})();
