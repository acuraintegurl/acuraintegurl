// Tandem — Figma import sheet. Every component in its main states, light and dark, as labelled frames.
// Import with the html.to.design plugin (see docs/figma-build-guide.md, "Fast start"), then turn each
// frame into a component and its siblings into variants. Live components, so it always matches the code.
(function () {
  var T = window.Tandem, h = React.createElement;
  var noop = function () {};
  var SRC = { n: 1, domain: 'notewise.example', title: 'Notewise pricing', snippet: 'Business: $18 per seat per month, billed annually.' };
  var STEPS = function (s) { return [
    { label: 'Find the closest competitors', status: 'done', duration: '0:02' },
    { label: 'Collect public pricing pages', status: s[1], duration: s[1] === 'done' ? '0:04' : '', tools: [{ name: 'search_web', args: '"business pricing"', status: s[1] === 'active' ? 'running' : 'done', duration: '2.1s', output: '9 results · kept 3' }] },
    { label: 'Share the table with the team', status: s[2], detail: s[2] === 'waiting' ? 'Waiting for your approval' : null },
    { label: 'Write the answer with sources', status: s[3] }
  ]; };

  // [group, frame label, width, element, optional action run after mount]
  var F = [
    ['Basics', 'Button / Primary', 360, h('div', { className: 'td-row' }, h(T.Button, { variant: 'primary' }, 'Approve'), h(T.Button, { variant: 'primary', size: 'sm' }, 'Approve'), h(T.Button, { variant: 'primary', disabled: true }, 'Approve'))],
    ['Basics', 'Button / Quiet', 360, h('div', { className: 'td-row' }, h(T.Button, { icon: 'retry' }, 'Retry'), h(T.Button, { size: 'sm' }, 'Edit'), h(T.Button, { disabled: true }, 'Edit'))],
    ['Basics', 'Button / Ghost + danger', 360, h('div', { className: 'td-row' }, h(T.Button, { variant: 'ghost' }, 'Cancel'), h(T.Button, { variant: 'ghost', size: 'sm', className: 'td-btn-danger' }, 'Deny'))],
    ['Basics', 'Badge / Tones', 520, h('div', { className: 'td-row' }, h(T.Badge, null, 'Neutral'), h(T.Badge, { tone: 'agent' }, 'Agent'), h(T.Badge, { tone: 'human' }, 'Human'), h(T.Badge, { tone: 'attention' }, 'Attention'), h(T.Badge, { tone: 'danger' }, 'Danger'), h(T.Badge, { tone: 'agent', outline: true }, 'Outline'))],
    ['Trust', 'ProvenanceBadge / Kinds', 520, h('div', { className: 'td-row' }, h(T.ProvenanceBadge, { kind: 'generated' }), h(T.ProvenanceBadge, { kind: 'suggested' }), h(T.ProvenanceBadge, { kind: 'edited' }), h(T.ProvenanceBadge, { kind: 'human' }))],
    ['Trust', 'ProvenanceMeter / Card', 400, h(T.ProvenanceMeter, { generated: 412, edited: 238, human: 310 })],
    ['Trust', 'ProvenanceMeter / Compact', 400, h(T.ProvenanceMeter, { compact: true, generated: 120, edited: 60, human: 260 })],
    ['Trust', 'SuggestionBlock / Pending', 560, h(T.SuggestionBlock, { reason: 'Shorter, and cites your pricing FAQ', original: 'If you are already on an annual plan, nothing changes until your renewal date.', onAccept: noop, onReject: noop, onEdit: noop }, 'Already on an annual plan? Your price stays the same until renewal.')],
    ['Trust', 'SuggestionBlock / Streaming', 560, h(T.SuggestionBlock, { streaming: true }, 'Already on an annual plan? Your price stays')],
    ['Trust', 'SuggestionBlock / Accepted', 560, h(T.SuggestionBlock, { decision: 'accepted' }, 'Already on an annual plan? Your price stays the same until renewal.')],
    ['Trust', 'SuggestionBlock / Rejected', 560, h(T.SuggestionBlock, { decision: 'rejected', original: 'x' }, '')],
    ['Trust', 'MemoryNotice / Updated', 560, h(T.MemoryNotice, { updated: true, memory: 'You report prices per seat, per month, in USD.', onView: noop, onForget: noop })],
    ['Trust', 'MemoryNotice / Forgotten', 560, h(T.MemoryNotice, { memory: 'x', onForget: noop }), 'Forget'],
    ['Trust', 'Citation / Closed', 360, h('p', { style: { margin: 0 } }, 'The cheapest tier is $18', h(T.Citation, { n: 1, source: SRC }), ' a seat.')],
    ['Trust', 'Citation / Open', 360, h('div', { style: { height: 150 } }, h('p', { style: { margin: 0 } }, 'The cheapest tier is $18', h(T.Citation, { n: 1, source: SRC, open: true }), ' a seat.'))],
    ['Trust', 'SourceList', 560, h(T.SourceList, { sources: [{ n: 1, title: 'Notewise pricing', domain: 'notewise.example' }, { n: 2, title: 'Minutely plans', domain: 'minutely.example' }, { n: 3, title: 'Recapr for teams', domain: 'recapr.example' }] })],
    ['Agent activity', 'ThinkingIndicator / Quiet', 360, h(T.ThinkingIndicator, { level: 'quiet' })],
    ['Agent activity', 'ThinkingIndicator / Narrated', 420, h(T.ThinkingIndicator, { level: 'narrated', step: 'Reading 4 of 12 sources', elapsed: 8 })],
    ['Agent activity', 'ThinkingIndicator / Estimated', 520, h(T.ThinkingIndicator, { level: 'estimated', label: 'Transcribing 14 calls', progress: 0.42, eta: 'about 6 min left', step: 'Call 6 of 14', onCancel: noop })],
    ['Agent activity', 'StreamingText', 520, h(T.StreamingText, { text: 'Notewise has the lowest business price at $18 per seat', streaming: true })],
    ['Agent activity', 'ToolCall / Running', 520, h(T.ToolCall, { name: 'run_code', args: 'normalise.py', status: 'running' })],
    ['Agent activity', 'ToolCall / Done', 520, h(T.ToolCall, { name: 'search_web', args: '"business pricing"', status: 'done', duration: '2.1s', output: 'x' })],
    ['Agent activity', 'ToolCall / Error', 520, h(T.ToolCall, { name: 'read_page', args: 'recapr.example', status: 'error', duration: '10s', output: 'x' })],
    ['Agent activity', 'ToolCall / Expanded', 520, h(T.ToolCall, { name: 'search_web', args: '"business pricing"', status: 'done', duration: '2.1s', defaultOpen: true, output: '9 results · kept 3\n1. notewise.example/pricing\n2. minutely.example/plans' })],
    ['Agent activity', 'AgentRun / Running', 560, h(T.AgentRun, { title: 'Compare business pricing', elapsed: 74, onStop: noop, steps: STEPS(['done', 'active', 'pending', 'pending']) })],
    ['Agent activity', 'AgentRun / Waiting', 560, h(T.AgentRun, { title: 'Compare business pricing', elapsed: 81, steps: STEPS(['done', 'done', 'waiting', 'pending']) })],
    ['Agent activity', 'AgentRun / Failed', 560, h(T.AgentRun, { title: 'Compare business pricing', elapsed: 40, defaultOpen: false, steps: STEPS(['done', 'done', 'error', 'pending']) })],
    ['Agent activity', 'AgentRun / Done, collapsed', 560, h(T.AgentRun, { title: 'Compare business pricing', elapsed: 161, defaultOpen: false, steps: STEPS(['done', 'done', 'done', 'done']) })],
    ['Input', 'PromptInput / Empty', 640, h(T.PromptInput, { placeholder: 'Ask anything', modes: [{ label: 'Web search', icon: 'globe' }], models: [{ id: 'auto', name: 'Auto' }] })],
    ['Input', 'PromptInput / Filled + attachments', 640, h(T.PromptInput, { defaultValue: 'Compare these two contracts', attachments: [{ name: 'MSA-2026.pdf', kind: 'pdf' }, { name: 'pricing.csv', kind: 'csv' }], modes: [{ label: 'Web search', icon: 'globe', active: true }], models: [{ id: 'auto', name: 'Auto' }] })],
    ['Input', 'PromptInput / Busy', 640, h(T.PromptInput, { busy: true })],
    ['Input', 'ModelPicker / Open', 360, h('div', { style: { height: 200 } }, h(T.ModelPicker, { defaultOpen: true, models: [{ id: 'auto', name: 'Auto', description: 'Picks the right model for each request' }, { id: 'deep', name: 'Deep', description: 'Slower; best for analysis', badge: 'New' }] }))],
    ['Human in the loop', 'ApprovalCard / Low', 560, h(T.ApprovalCard, { risk: 'low', title: 'Save the table to your Drafts?', action: { tool: 'drive.create', target: 'Drafts (only you)' }, onEdit: noop })],
    ['Human in the loop', 'ApprovalCard / Medium', 560, h(T.ApprovalCard, { risk: 'medium', title: 'Update the owner on 38 CRM accounts?', description: 'Moves every Nordics account from Priya to Jonas.', action: { tool: 'crm.update', target: '38 accounts · field: owner', preview: 'Priya Raman → Jonas Berg' }, onEdit: noop })],
    ['Human in the loop', 'ApprovalCard / High', 560, h(T.ApprovalCard, { risk: 'high', title: 'Refund $1,240 to Halvorsen Studio?', description: "Refunds can't be reversed.", approveLabel: 'Refund $1,240', action: { tool: 'payments.refund', target: 'Invoice INV-2291 · $1,240.00' } })],
    ['Human in the loop', 'ApprovalCard / Approved', 560, h(T.ApprovalCard, { decision: 'approved', title: 'Update the owner on 38 CRM accounts?', risk: 'medium' })],
    ['Human in the loop', 'ApprovalCard / Denied', 560, h(T.ApprovalCard, { decision: 'denied', title: 'Refund $1,240 to Halvorsen Studio?', risk: 'high' })],
    ['Human in the loop', 'ChoicePrompt / Default', 560, h(T.ChoicePrompt, { agentName: 'Ops agent', question: 'Which record should I keep?', options: [{ label: 'Halvorsen Studio AS', description: '12 contacts', recommended: true }, { label: 'Halvorsen Studio', description: '2 contacts' }] })],
    ['Control', 'AutonomyControl', 560, h(T.AutonomyControl, { agentName: 'the Ops agent', value: 'risky', alwaysAsk: ['payments', 'deleting records'] })],
    ['Control', 'ActionReceipt / Undoable', 560, h(T.ActionReceipt, { title: 'Moved 38 CRM accounts from Priya to Jonas', agent: 'Ops agent', time: 'just now', onUndo: noop, onView: noop })],
    ['Control', 'ActionReceipt / Expired', 560, h(T.ActionReceipt, { title: 'Archived 112 resolved tickets', agent: 'Support agent', time: '2 min ago', undoSeconds: 0, onUndo: noop, onView: noop })],
    ['Control', 'ActionReceipt / Undone', 560, h(T.ActionReceipt, { title: 'x', undoneTitle: 'Undone. All 38 accounts are back with Priya.', agent: 'Ops agent', time: 'just now', onUndo: noop }), 'Undo'],
    ['Conversation', 'Message / User', 560, h(T.Message, { role: 'user' }, 'Which meeting-notes app is cheapest for teams?')],
    ['Conversation', 'Message / Assistant', 560, h(T.Message, { role: 'assistant', author: 'Research agent', time: '2:14 PM', provenance: 'generated' }, h('p', null, 'Notewise is the cheapest at $18 a seat on annual billing.'))],
    ['Conversation', 'FeedbackBar / Default', 360, h(T.FeedbackBar, null)],
    ['Conversation', 'FeedbackBar / Good', 360, h(T.FeedbackBar, { rating: 'up' })],
    ['Conversation', 'FeedbackBar / Bad, reasons', 560, h(T.FeedbackBar, null), 'Bad response'],
    ['Conversation', 'FollowUps', 560, h(T.FollowUps, { items: ['Turn this into a one-page brief', 'Add annual totals for 12 people'] })],
    ['States', 'AIError / Failed', 560, h(T.AIError, { title: 'Stopped at step 3 of 4', reason: 'The CRM rejected the request: its API token expired.', completed: ['Read new sign-ups', 'Enrich with company size'], failedStep: 'Create CRM contacts', primaryLabel: 'Retry from step 3', secondaryLabel: 'Reconnect the CRM' })],
    ['States', 'AIError / Limit', 560, h(T.AIError, { kind: 'limit', title: 'Paused: not enough credits', reason: 'This run needs about 2,400 credits. You have 1,880 left.', primaryLabel: 'Add credits', secondaryLabel: 'Run on the first 500' })],
    ['States', 'UsageMeter / Normal', 400, h(T.UsageMeter, { used: 640, limit: 1000, resets: 'Jan 1' })],
    ['States', 'UsageMeter / Low', 400, h(T.UsageMeter, { used: 860, limit: 1000, resets: 'Jan 1', actionLabel: 'Add credits' })],
    ['States', 'UsageMeter / Full', 400, h(T.UsageMeter, { used: 1000, limit: 1000, resets: 'Jan 1', actionLabel: 'Upgrade' })]
  ];

  function Theme(props) {
    var groups = [];
    F.forEach(function (f) { if (groups.indexOf(f[0]) < 0) groups.push(f[0]); });
    return h('section', { className: 'sheet-theme', 'data-theme': props.theme },
      h('h1', null, 'Tandem — ' + (props.theme === 'dark' ? 'Dark' : 'Light')),
      groups.map(function (g) {
        return h('div', { key: g, className: 'sheet-group' }, h('h2', null, g),
          h('div', { className: 'sheet-row' }, F.filter(function (f) { return f[0] === g; }).map(function (f, i) {
            return h('div', { key: i, 'data-frame': f[1], 'data-click': f[4] || null },
              h('span', { className: 'sheet-label' }, f[1]),
              h('div', { className: 'sheet-body', style: { '--w': f[2] + 'px' } }, f[3]));
          })));
      }));
  }
  ReactDOM.createRoot(document.getElementById('sheet')).render(h(React.Fragment, null, h(Theme, { theme: 'light' }), h(Theme, { theme: 'dark' })));

  // States that only exist after a click.
  setTimeout(function () {
    document.querySelectorAll('[data-click]').forEach(function (frame) {
      var name = frame.getAttribute('data-click');
      var btn = Array.prototype.find.call(frame.querySelectorAll('button'), function (b) { return b.getAttribute('aria-label') === name || b.textContent.trim().indexOf(name) === 0; });
      if (btn) btn.click();
    });
  }, 50);
})();
