// Agent workspace — a scripted, interactive demo of a full agent run built only from Tandem components.
// Companies, prices and sources below are fictional sample data.
(function () {
  var T = window.Tandem, h = React.createElement;
  var useState = React.useState, useEffect = React.useEffect, useRef = React.useRef;

  var SOURCES = [
    { n: 1, domain: 'notewise.example', title: 'Notewise pricing', snippet: 'Business: $18 per seat per month, billed annually.' },
    { n: 2, domain: 'minutely.example', title: 'Minutely plans', snippet: 'Team plan — $24/user/mo, or $20 billed yearly.' },
    { n: 3, domain: 'recapr.example', title: 'Recapr for teams', snippet: 'Pro Teams €22 per member monthly.' }
  ];
  var ANSWER = 'Notewise is the cheapest business tier at $18 per seat on annual billing. Minutely and Recapr land within a few dollars once you convert annual and euro pricing to monthly USD.';

  // The script: each phase lasts `ms`, then advances. `null` waits for the person.
  var PHASES = [
    { ms: 1400 },          // 0 thinking
    { ms: 1800 },          // 1 step 1 active
    { ms: 2200 },          // 2 step 2 active (search)
    { ms: 2200 },          // 3 step 3 active (code)
    { ms: null },          // 4 waiting for approval
    { ms: 1200 },          // 5 sending
    { ms: null },          // 6 writing (streaming drives the advance)
    { ms: null }           // 7 done
  ];

  function steps(p, denied) {
    function st(i) { // status of step i at phase p
      var activeAt = [1, 2, 3, 4, 6][i];
      if (i === 3) { if (p < 4) return 'pending'; if (p === 4) return 'waiting'; if (p === 5) return 'active'; return 'done'; }
      if (p < activeAt) return 'pending';
      if (p === activeAt || (i === 4 && p === 6)) return 'active';
      return 'done';
    }
    return [
      { label: 'Find the closest competitors', status: st(0), duration: p > 1 ? '0:02' : '' },
      { label: 'Collect public pricing pages', status: st(1), duration: p > 2 ? '0:04' : '', tools: p >= 2 ? [{ name: 'search_web', args: '"meeting notes app business pricing"', status: p > 2 ? 'done' : 'running', duration: p > 2 ? '2.1s' : '', output: '9 results · kept 3\n1. notewise.example/pricing\n2. minutely.example/plans\n3. recapr.example/teams' }] : null },
      { label: 'Normalise to monthly USD per seat', status: st(2), duration: p > 3 ? '0:03' : '', detail: st(2) === 'active' ? 'Converting annual and euro prices' : null, tools: p >= 3 ? [{ name: 'run_code', args: 'normalise.py', status: p > 3 ? 'done' : 'running', duration: p > 3 ? '0.8s' : '', output: 'notewise   18.00\nminutely   20.00\nrecapr     23.76  (EUR→USD 1.08)' }] : null },
      { label: denied ? 'Share with the team (skipped)' : 'Share the table with the team', status: st(3), detail: denied && p > 4 ? 'You chose not to send it.' : st(3) === 'waiting' ? 'Waiting for your approval' : null, duration: p > 5 ? '0:01' : '' },
      { label: 'Write the answer with sources', status: st(4) }
    ];
  }

  function Thread(props) {
    var sp = useState(0), phase = sp[0], setPhase = sp[1];
    var sd = useState(false), denied = sd[0], setDenied = sd[1];
    var sc = useState(0), chars = sc[0], setChars = sc[1];
    var endRef = useRef(null);

    useEffect(function () { // timed phases
      var ms = PHASES[phase].ms;
      if (ms == null) return undefined;
      var id = setTimeout(function () { setPhase(phase + 1); }, ms);
      return function () { clearTimeout(id); };
    }, [phase]);

    useEffect(function () { // streaming in phase 6
      if (phase !== 6) return undefined;
      if (chars >= ANSWER.length) { var d = setTimeout(function () { setPhase(7); }, 300); return function () { clearTimeout(d); }; }
      var id = setTimeout(function () { setChars(Math.min(ANSWER.length, chars + 3)); }, 18);
      return function () { clearTimeout(id); };
    }, [phase, chars]);

    useEffect(function () { if (endRef.current) endRef.current.scrollIntoView({ block: 'end', behavior: 'smooth' }); }, [phase, Math.floor(chars / 40)]);

    var running = phase >= 1 && phase < 7 && phase !== 4;
    if (props.onBusy) props.onBusy(running || phase === 0);

    var items = [h(T.Message, { key: 'u', role: 'user' }, 'Which meeting-notes app has the cheapest business tier? Share the comparison with the team.')];
    if (phase === 0) items.push(h(T.ThinkingIndicator, { key: 't', level: 'quiet', label: 'Planning' }));
    if (phase >= 1) items.push(h(T.AgentRun, { key: 'run', title: 'Compare business-tier pricing', elapsed: 0, live: phase < 7, onStop: function () {}, steps: steps(phase, denied) }));
    if (phase >= 4) items.push(h(T.ApprovalCard, { key: 'ap', title: 'Post the comparison table to #design-team?', description: 'Visible to 9 people. Posts as you.', risk: 'medium',
      action: { tool: 'slack.post', target: '#design-team (9 members)', preview: 'Business-tier pricing, monthly per seat:\nNotewise $18 · Minutely $20 · Recapr $23.76' },
      onApprove: function () { setPhase(5); }, onDeny: function () { setDenied(true); setPhase(6); } }));
    if (phase >= 6) {
      var done = phase === 7;
      items.push(h(T.Message, { key: 'a', role: 'assistant', author: 'Research agent', time: 'now', provenance: 'generated',
        footer: done ? h(T.FeedbackBar, null) : null },
        h('div', { className: 'ws-answer' },
          done ? h('p', { style: { margin: 0 } }, 'Notewise is the cheapest business tier at $18 per seat on annual billing',
              h(T.Citation, { n: 1, source: SOURCES[0] }), '. Minutely and Recapr land within a few dollars once you convert annual and euro pricing to monthly USD',
              h(T.Citation, { n: 2, source: SOURCES[1] }), h(T.Citation, { n: 3, source: SOURCES[2] }), '.')
            : h(T.StreamingText, { text: ANSWER.slice(0, chars), streaming: true }),
          done ? h('table', null,
            h('thead', null, h('tr', null, h('th', null, 'App'), h('th', null, 'Plan'), h('th', null, 'Per seat / month'))),
            h('tbody', null,
              h('tr', null, h('td', null, 'Notewise'), h('td', null, 'Business (annual)'), h('td', { className: 'num' }, '$18.00')),
              h('tr', null, h('td', null, 'Minutely'), h('td', null, 'Team (annual)'), h('td', { className: 'num' }, '$20.00')),
              h('tr', null, h('td', null, 'Recapr'), h('td', null, 'Pro Teams'), h('td', { className: 'num' }, '$23.76')))) : null,
          done ? h(T.SourceList, { sources: SOURCES }) : null)));
      if (done) items.push(h(T.FollowUps, { key: 'f', items: ['Turn this into a one-page brief', 'Add annual totals for a 12-person team', 'Which one has the best Slack integration?'] }));
    }
    items.push(h('div', { key: 'end', ref: endRef }));
    return h('div', { className: 'ws-thread' }, items);
  }

  function App() {
    var sr = useState(1), run = sr[0], setRun = sr[1];
    var sb = useState(true), busy = sb[0], setBusy = sb[1];
    var chats = ['Compare business-tier pricing', 'Q4 roadmap risks', 'Interview notes synthesis', 'Onboarding email drafts'];
    return h('div', { className: 'ws' },
      h('aside', { className: 'ws-side', 'aria-label': 'Workspace' },
        h('div', { className: 'ws-brand' }, h('i', { 'aria-hidden': true }), 'Workspace'),
        h(T.Button, { className: 'ws-new', icon: 'plus' }, 'New task'),
        h('p', { className: 'ws-group' }, 'Today'),
        h('ul', { className: 'ws-chats' }, chats.map(function (c, i) { return h('li', { key: c }, h('a', { href: '#', 'aria-current': i === 0 ? 'page' : undefined }, c)); })),
        h(T.UsageMeter, { label: 'Agent credits', used: 812, limit: 1000, resets: 'Jan 1' })),
      h('main', { className: 'ws-main' },
        h('header', { className: 'ws-head' },
          h('h1', null, 'Compare business-tier pricing'),
          h(T.Badge, { tone: 'agent', mark: 'agent' }, 'Research agent'),
          h(T.Button, { size: 'sm', icon: 'retry', className: 'ws-replay', onClick: function () { setRun(run + 1); } }, 'Replay demo')),
        h('div', { className: 'ws-scroll' }, h(Thread, { key: run, onBusy: function (b) { if (b !== busy) setTimeout(function () { setBusy(b); }, 0); } })),
        h('div', { className: 'ws-composer' },
          h(T.PromptInput, { placeholder: 'Ask a follow-up or give the agent a new task', busy: busy,
            modes: [{ label: 'Web search', icon: 'globe', active: true }],
            models: [{ id: 'auto', name: 'Auto', description: 'Picks the right model for each request' }, { id: 'deep', name: 'Deep', description: 'Slower; best for analysis' }], model: 'auto' }),
          h('span', { className: 'td-disclaimer' }, 'Sample data. Companies and prices in this demo are fictional.'))));
  }

  ReactDOM.createRoot(document.getElementById('app')).render(h(App));
})();
