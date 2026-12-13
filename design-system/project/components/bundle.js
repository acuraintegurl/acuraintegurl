/* @ds-bundle: {"format":4,"namespace":"Tandem","components":[{"name":"Button"},{"name":"Badge"},{"name":"ProvenanceBadge"},{"name":"ThinkingIndicator"},{"name":"StreamingText"},{"name":"AgentRun"},{"name":"ToolCall"},{"name":"Citation"},{"name":"SourceList"},{"name":"PromptInput"},{"name":"ModelPicker"},{"name":"ApprovalCard"},{"name":"ChoicePrompt"},{"name":"Message"},{"name":"FeedbackBar"},{"name":"FollowUps"},{"name":"AIError"},{"name":"UsageMeter"},{"name":"AutonomyControl"},{"name":"ActionReceipt"},{"name":"ProvenanceMeter"},{"name":"SuggestionBlock"},{"name":"MemoryNotice"}]} */
(function () {
  var React = window.React;
  var h = React.createElement, useState = React.useState, useEffect = React.useEffect;

  function cx() { return Array.prototype.filter.call(arguments, Boolean).join(' '); }
  function omit(o, keys) { var r = {}; for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k) && keys.indexOf(k) < 0) r[k] = o[k]; return r; }
  function fmt(sec) { sec = Math.max(0, Math.floor(sec || 0)); var m = Math.floor(sec / 60), s = sec % 60; return m + ':' + (s < 10 ? '0' : '') + s; }

  var PATHS = {
    check: 'M5 12.5l4.5 4.5L19 7.5',
    x: 'M6 6l12 12M18 6L6 18',
    chevron: 'M9 6l6 6-6 6',
    down: 'M6 9l6 6 6-6',
    up: 'M12 19V5M5.5 11.5L12 5l6.5 6.5',
    plus: 'M12 5v14M5 12h14',
    clip: 'M20 11.5l-8.2 8.2a5 5 0 0 1-7.1-7.1l8.5-8.5a3.3 3.3 0 0 1 4.7 4.7l-8.5 8.5a1.7 1.7 0 0 1-2.4-2.4l7.8-7.8',
    mic: 'M12 15a3 3 0 0 0 3-3V6a3 3 0 0 0-6 0v6a3 3 0 0 0 3 3zM6 11a6 6 0 0 0 12 0M12 17v3',
    alert: 'M12 9v4M12 16.5v.01M10.3 4.2L2.8 17.5a2 2 0 0 0 1.7 3h15a2 2 0 0 0 1.7-3L13.7 4.2a2 2 0 0 0-3.4 0z',
    copy: 'M9 9h10v10H9zM5 15V5h10',
    retry: 'M20 11a8 8 0 1 0-2.3 5.7M20 5v6h-6',
    thumb: 'M7 11v9H4v-9zM7 11l4-7a2 2 0 0 1 3 2l-1 4h5a2 2 0 0 1 2 2.3l-1.2 6a2 2 0 0 1-2 1.7H7',
    arrow: 'M5 12h14M13 6l6 6-6 6',
    clock: 'M12 7v5l3 2M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18z',
    globe: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM3 12h18M12 3c2.5 2.5 3.5 5.5 3.5 9s-1 6.5-3.5 9c-2.5-2.5-3.5-5.5-3.5-9s1-6.5 3.5-9z',
    pause: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM10 9v6M14 9v6',
    undo: 'M4 11a8 8 0 1 1 2.3 5.7M4 5v6h6',
    bookmark: 'M7 4h10v16l-5-4-5 4z',
    shield: 'M12 3l7 3v5c0 4.5-3 8.5-7 10-4-1.5-7-5.5-7-10V6z'
  };

  function Icon(p) {
    return h('svg', { className: cx('td-icon', p.className), viewBox: '0 0 24 24', width: p.size || 16, height: p.size || 16, fill: 'none', stroke: 'currentColor', strokeWidth: 1.75, strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': true }, h('path', { d: PATHS[p.name] }));
  }
  function Spinner() { return h('span', { className: 'td-spin', 'aria-hidden': true }); }
  function Dots() { return h('span', { className: 'td-dots', 'aria-hidden': true }, h('i'), h('i'), h('i')); }

  /* live-ticking seconds counter: starts at `from`, ticks while `live` */
  function useElapsed(from, live) {
    var st = useState(from || 0), sec = st[0], set = st[1];
    useEffect(function () { set(from || 0); }, [from]);
    useEffect(function () {
      if (!live) return undefined;
      var id = setInterval(function () { set(function (s) { return s + 1; }); }, 1000);
      return function () { clearInterval(id); };
    }, [live]);
    return sec;
  }

  /* ---------- Button ---------- */
  function Button(props) {
    var variant = props.variant || 'quiet', size = props.size || 'md';
    var rest = omit(props, ['variant', 'size', 'icon', 'className', 'children']);
    return h('button', Object.assign({ type: 'button' }, rest, { className: cx('td-btn', 'td-btn-' + variant, size === 'sm' && 'td-btn-sm', props.className) }),
      props.icon ? h(Icon, { name: props.icon }) : null, props.children);
  }

  /* ---------- Badge ---------- */
  function Badge(props) {
    var tone = props.tone || 'neutral';
    return h('span', { className: cx('td-badge', tone !== 'neutral' && 'td-badge-' + tone, props.outline && 'td-badge-outline', props.className) },
      props.mark ? h('span', { className: 'td-mark-' + props.mark, 'aria-hidden': true }) : null, props.children);
  }

  var PROV = {
    generated: { tone: 'agent', mark: 'agent', label: 'AI-generated' },
    suggested: { tone: 'agent', mark: 'agent', label: 'AI-suggested', outline: true },
    edited: { tone: 'human', mark: 'human', label: 'Edited by you' },
    human: { tone: 'human', mark: 'human', label: 'Written by you', outline: true }
  };
  function ProvenanceBadge(props) {
    var p = PROV[props.kind || 'generated'];
    return h(Badge, { tone: p.tone, mark: p.mark, outline: p.outline }, props.label || p.label);
  }

  /* ---------- ThinkingIndicator ---------- */
  function ThinkingIndicator(props) {
    var level = props.level || 'quiet', label = props.label || 'Thinking';
    var sec = useElapsed(props.elapsed || 0, !!props.live);
    if (level === 'estimated') {
      var pct = Math.round(Math.max(0, Math.min(1, props.progress || 0)) * 100);
      return h('div', { className: 'td-think-card', role: 'status', 'aria-live': 'polite' },
        h('div', { className: 'td-think-top' },
          h(Spinner), h('span', { className: 'td-think-label td-grow' }, label),
          props.eta ? h('span', { className: 'td-num' }, props.eta) : null,
          props.onCancel !== undefined ? h(Button, { size: 'sm', variant: 'ghost', onClick: props.onCancel }, 'Cancel') : null),
        h('div', { className: 'td-track', role: 'progressbar', 'aria-valuemin': 0, 'aria-valuemax': 100, 'aria-valuenow': pct, 'aria-label': label },
          h('div', { className: 'td-fill', style: { width: pct + '%' } })),
        props.step ? h('div', { className: 'td-think-step' }, props.step) : null);
    }
    return h('span', { className: 'td-think', role: 'status', 'aria-live': 'polite' },
      h(Dots), h('span', { className: 'td-think-label' }, label),
      level === 'narrated' && props.step ? [h('span', { key: 's', className: 'td-think-sep', 'aria-hidden': true }, '·'), h('span', { key: 't' }, props.step)] : null,
      level === 'narrated' ? h('span', { className: 'td-num', 'aria-label': sec + ' seconds' }, fmt(sec)) : null);
  }

  /* ---------- StreamingText ---------- */
  function StreamingText(props) {
    return h('p', { className: 'td-stream', 'aria-busy': props.streaming ? 'true' : 'false' }, props.text, props.streaming ? h('span', { className: 'td-caret', 'aria-hidden': true }) : null);
  }

  /* ---------- ToolCall ---------- */
  function ToolCall(props) {
    var st = useState(!!props.defaultOpen), open = st[0], setOpen = st[1];
    var status = props.status || 'done';
    var ico = status === 'running' ? h(Spinner) : status === 'error' ? h(Icon, { name: 'x', className: 'td-err' }) : h(Icon, { name: 'check', className: 'td-ok' });
    var canOpen = !!props.output;
    return h('div', { className: 'td-tool', 'data-open': open ? 'true' : 'false' },
      h('button', { type: 'button', className: 'td-tool-head', 'aria-expanded': canOpen ? open : undefined, disabled: !canOpen, onClick: function () { if (canOpen) setOpen(!open); } },
        h(Icon, { name: 'chevron', size: 14, className: 'td-tool-chev' }), ico,
        h('span', { className: 'td-mono' }, h('span', { className: 'td-tool-name' }, props.name), props.args != null ? '(' + props.args + ')' : null),
        props.duration ? h('span', { className: 'td-num' }, props.duration) : null),
      open && canOpen ? h('pre', { className: 'td-tool-out' }, props.output) : null);
  }

  /* ---------- AgentRun ---------- */
  function stepIcon(s) {
    if (s === 'done') return h(Icon, { name: 'check', className: 'td-ok' });
    if (s === 'active') return h(Spinner);
    if (s === 'waiting') return h(Icon, { name: 'pause', className: 'td-wait' });
    if (s === 'error') return h(Icon, { name: 'x', className: 'td-err' });
    return h('span', { className: 'td-ring' });
  }
  var STEP_WORD = { done: 'done', active: 'in progress', waiting: 'waiting for you', error: 'failed', pending: 'not started' };
  function AgentRun(props) {
    var steps = props.steps || [];
    var st = useState(props.defaultOpen !== false), open = st[0], setOpen = st[1];
    var idx = 0; steps.forEach(function (s, i) { if (s.status !== 'pending') idx = i + 1; });
    var running = steps.some(function (s) { return s.status === 'active'; });
    var sec = useElapsed(props.elapsed || 0, !!props.live && running);
    var failed = steps.some(function (s) { return s.status === 'error'; });
    var waiting = steps.some(function (s) { return s.status === 'waiting'; });
    var allDone = steps.length && steps.every(function (s) { return s.status === 'done'; });
    var headIco = failed ? h(Icon, { name: 'alert', className: 'td-err' }) : waiting ? h(Icon, { name: 'pause', className: 'td-wait' }) : allDone ? h(Icon, { name: 'check', className: 'td-ok' }) : h(Spinner);
    var meta = allDone ? 'Done in ' + fmt(sec) : 'Step ' + Math.max(1, idx) + ' of ' + steps.length + ' · ' + fmt(sec);
    return h('section', { className: 'td-run', 'aria-label': props.title },
      h('div', { className: 'td-run-head' }, headIco,
        h('span', { className: 'td-run-title' }, props.title),
        h('span', { className: 'td-run-meta', role: 'status' }, meta),
        running && props.onStop !== undefined ? h(Button, { size: 'sm', onClick: props.onStop }, h('span', { className: 'td-stop-sq', 'aria-hidden': true }), 'Stop') : null),
      h('div', { className: 'td-segs', 'aria-hidden': true }, steps.map(function (s, i) { return h('span', { key: i, className: cx('td-seg', s.status !== 'pending' && 'td-seg-' + s.status) }); })),
      open ? h('ol', { className: 'td-steps' }, steps.map(function (s, i) {
        return h('li', { key: i, className: cx('td-step', 'td-step-' + (s.status || 'pending')) },
          h('span', { className: 'td-step-ico' }, stepIcon(s.status)),
          h('span', { className: 'td-step-label' }, s.label, h('span', { className: 'td-sr' }, ', ' + STEP_WORD[s.status || 'pending'])),
          h('span', { className: 'td-num' }, s.duration || ''),
          s.detail ? h('span', { className: 'td-step-detail' }, s.detail) : null,
          s.tools && s.tools.length ? h('span', { className: 'td-step-tools' }, s.tools.map(function (t, j) { return h(ToolCall, Object.assign({ key: j }, t)); })) : null);
      })) : null,
      h('button', { type: 'button', className: 'td-step-toggle', 'aria-expanded': open, onClick: function () { setOpen(!open); } },
        h(Icon, { name: open ? 'down' : 'chevron', size: 14 }), open ? 'Hide steps' : 'Show all ' + steps.length + ' steps'));
  }

  /* ---------- Citation / SourceList ---------- */
  function Citation(props) {
    var s = props.source || {};
    var sa = useState('start'), align = sa[0], setAlign = sa[1];
    var ref = React.useRef(null);
    function place() { // flip the card to the marker's right edge when it would run off-screen
      var el = ref.current; if (!el) return;
      var r = el.getBoundingClientRect(), vw = document.documentElement.clientWidth || window.innerWidth;
      setAlign(r.left + 288 > vw ? 'end' : 'start');
    }
    useEffect(function () { if (props.open) place(); }, [props.open]);
    return h('span', { ref: ref, className: 'td-cite-wrap', 'data-open': props.open ? 'true' : 'false', 'data-align': align, onMouseEnter: place, onFocus: place },
      h('button', { type: 'button', className: 'td-cite', 'aria-label': 'Source ' + props.n + ': ' + (s.title || '') }, props.n),
      h('span', { className: 'td-source-pop', role: 'tooltip' },
        h('span', { className: 'td-source-domain' }, h(Icon, { name: 'globe', size: 12 }), s.domain),
        h('span', { className: 'td-source-title', style: { display: 'block' } }, s.title),
        s.snippet ? h('span', { className: 'td-source-snippet', style: { display: 'block' } }, s.snippet) : null));
  }
  function SourceList(props) {
    return h('ol', { className: 'td-sources', 'aria-label': 'Sources' }, (props.sources || []).map(function (s, i) {
      return h('li', { key: i, className: 'td-source' },
        h('span', { className: 'td-cite', 'aria-hidden': true, style: { display: 'inline-grid', placeItems: 'center' } }, s.n || i + 1),
        h('span', { className: 'td-source-body' },
          h('span', { className: 'td-source-title', style: { display: 'block' } }, s.title),
          h('span', { className: 'td-source-domain' }, s.domain)));
    }));
  }

  /* ---------- ModelPicker ---------- */
  function ModelPicker(props) {
    var models = props.models || [];
    var so = useState(!!props.defaultOpen), open = so[0], setOpen = so[1];
    var sv = useState(props.value || (models[0] && models[0].id)), val = sv[0], setVal = sv[1];
    var cur = models.filter(function (m) { return m.id === val; })[0] || {};
    return h('div', { className: 'td-picker' },
      h('button', { type: 'button', className: 'td-chip', 'aria-haspopup': 'listbox', 'aria-expanded': open, onClick: function () { setOpen(!open); } }, cur.name || 'Model', h(Icon, { name: 'down', size: 14 })),
      open ? h('ul', { className: 'td-menu', role: 'listbox', 'aria-label': 'Model' }, models.map(function (m) {
        var sel = m.id === val;
        return h('li', { key: m.id },
          h('button', { type: 'button', role: 'option', 'aria-selected': sel, className: 'td-option', onClick: function () { setVal(m.id); setOpen(false); if (props.onChange) props.onChange(m.id); } },
            h('span', { className: 'td-option-name' }, m.name, m.badge ? h(Badge, { tone: 'agent' }, m.badge) : null),
            sel ? h(Icon, { name: 'check' }) : null,
            m.description ? h('span', { className: 'td-option-desc' }, m.description) : null));
      })) : null);
  }

  /* ---------- PromptInput ---------- */
  function PromptInput(props) {
    var sv = useState(props.defaultValue || ''), val = sv[0], setVal = sv[1];
    var sa = useState(props.attachments || []), files = sa[0], setFiles = sa[1];
    var sm = useState((props.modes || []).map(function (m) { return !!m.active; })), on = sm[0], setOn = sm[1];
    var busy = !!props.busy;
    function submit() { if (busy) { if (props.onStop) props.onStop(); return; } if (!val.trim()) return; if (props.onSubmit) props.onSubmit(val); setVal(''); }
    return h('div', { className: 'td-prompt' },
      files.length ? h('div', { className: 'td-attach-row' }, files.map(function (f, i) {
        return h('span', { key: f.name + i, className: 'td-attach' },
          h('span', { className: 'td-attach-kind' }, f.kind || 'file'), f.name,
          h('button', { type: 'button', className: 'td-iconbtn', 'aria-label': 'Remove ' + f.name, onClick: function () { setFiles(files.filter(function (_, j) { return j !== i; })); } }, h(Icon, { name: 'x', size: 12 })));
      })) : null,
      h('textarea', { className: 'td-textarea', rows: 2, value: val, placeholder: props.placeholder || 'Ask anything', 'aria-label': props.placeholder || 'Message',
        onChange: function (e) { setVal(e.target.value); },
        onKeyDown: function (e) { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); submit(); } } }),
      h('div', { className: 'td-prompt-bar' },
        h('button', { type: 'button', className: 'td-iconbtn', 'aria-label': 'Add files or connectors' }, h(Icon, { name: 'plus' })),
        (props.modes || []).map(function (m, i) {
          return h('button', { key: m.label, type: 'button', className: 'td-chip', 'aria-pressed': on[i], onClick: function () { var n = on.slice(); n[i] = !n[i]; setOn(n); } }, m.icon ? h(Icon, { name: m.icon, size: 14 }) : null, m.label);
        }),
        h('span', { className: 'td-grow' }),
        props.models ? h(ModelPicker, { models: props.models, value: props.model }) : null,
        h('button', { type: 'button', className: 'td-iconbtn', 'aria-label': 'Dictate' }, h(Icon, { name: 'mic' })),
        h('button', { type: 'button', className: 'td-send', 'aria-label': busy ? 'Stop generating' : 'Send', disabled: !busy && !val.trim(), onClick: submit },
          busy ? h('span', { className: 'td-stop-sq' }) : h(Icon, { name: 'up' }))));
  }

  /* ---------- ApprovalCard ---------- */
  var RISK = { low: ['neutral', 'Low impact'], medium: ['attention', 'Changes data'], high: ['danger', 'Irreversible'] };
  function ApprovalCard(props) {
    var sd = useState(props.decision || null), decision = sd[0], setDecision = sd[1];
    var sr = useState(false), remember = sr[0], setRemember = sr[1];
    var risk = RISK[props.risk || 'low'];
    function decide(d, cb) { setDecision(d); if (cb) cb({ remember: remember }); }
    var a = props.action || {};
    return h('section', { className: 'td-card', 'aria-label': 'Approval request' },
      h('div', { className: 'td-approve-head' }, h(Icon, { name: 'pause' }), h('span', { className: 'td-grow' }, decision ? 'Approval request' : 'Needs your approval'), h(Badge, { tone: risk[0] }, risk[1])),
      h('div', { className: 'td-card-body' },
        h('h3', { className: 'td-card-title' }, props.title),
        props.description ? h('p', { className: 'td-card-text' }, props.description) : null,
        a.tool ? h('pre', { className: 'td-well' }, h('span', { className: 'td-well-label' }, a.tool + ' → '), a.target, a.preview ? '\n\n' + a.preview : '') : null),
      decision ? h('div', { className: 'td-resolved', role: 'status' }, h(Icon, { name: decision === 'denied' ? 'x' : 'check' }), decision === 'approved' ? 'You approved this' + (remember ? ' and future requests like it' : '') : decision === 'denied' ? 'You denied this. The agent will not run it.' : 'Sent back to edit')
        : h('div', { className: 'td-card-foot' },
          h('label', { className: 'td-check' }, h('input', { type: 'checkbox', checked: remember, onChange: function (e) { setRemember(e.target.checked); } }), props.rememberLabel || 'Always allow in this chat'),
          h('span', { className: 'td-grow' }),
          h(Button, { size: 'sm', variant: 'ghost', className: 'td-btn-danger', onClick: function () { decide('denied', props.onDeny); } }, 'Deny'),
          props.onEdit !== undefined ? h(Button, { size: 'sm', onClick: function () { decide('edit', props.onEdit); } }, 'Edit') : null,
          h(Button, { size: 'sm', variant: 'primary', onClick: function () { decide('approved', props.onApprove); } }, props.approveLabel || 'Approve')));
  }

  /* ---------- ChoicePrompt ---------- */
  var choiceSeq = 0;
  function ChoicePrompt(props) {
    var sn = useState(function () { choiceSeq += 1; return 'td-choice-' + choiceSeq; }), name = sn[0];
    var opts = props.options || [];
    var sv = useState(null), val = sv[0], setVal = sv[1];
    var ss = useState(false), sent = ss[0], setSent = ss[1];
    return h('section', { className: 'td-card' },
      h('div', { className: 'td-card-body' },
        h('div', { className: 'td-msg-who' }, h('span', { className: 'td-avatar', 'aria-hidden': true }, h('i')), props.agentName || 'Agent', h('span', { className: 'td-muted', style: { fontWeight: 400 } }, 'is asking')),
        h('h3', { className: 'td-card-title', id: name + '-q' }, props.question),
        sent ? h('p', { className: 'td-card-text', role: 'status' }, 'You chose: ' + opts[val].label)
          : h('fieldset', { className: 'td-choices', 'aria-labelledby': name + '-q' }, opts.map(function (o, i) {
            return h('label', { key: i, className: 'td-choice' },
              h('input', { type: 'radio', name: name, checked: val === i, onChange: function () { setVal(i); } }),
              h('span', { className: 'td-choice-label' }, o.label, o.recommended ? h(Badge, { tone: 'agent', mark: 'agent' }, 'Recommended') : null),
              o.description ? h('span', { className: 'td-choice-desc' }, o.description) : null);
          }))),
      sent ? null : h('div', { className: 'td-card-foot' },
        h(Button, { size: 'sm', variant: 'ghost', onClick: props.onSkip }, 'Let the agent decide'),
        h('span', { className: 'td-grow' }),
        h(Button, { size: 'sm', variant: 'primary', disabled: val === null, onClick: function () { setSent(true); if (props.onSubmit) props.onSubmit(opts[val]); } }, 'Continue')));
  }

  /* ---------- Message ---------- */
  function Message(props) {
    var user = props.role === 'user';
    return h('article', { className: cx('td-msg', user && 'td-msg-user') },
      user ? null : h('div', { className: 'td-msg-who' }, h('span', { className: 'td-avatar', 'aria-hidden': true }, h('i')), props.author || 'Assistant', props.time ? h('span', { className: 'td-num' }, props.time) : null, props.provenance ? h(ProvenanceBadge, { kind: props.provenance }) : null),
      h('div', { className: 'td-msg-body' }, props.children),
      props.footer ? h('div', { className: 'td-msg-foot' }, props.footer) : null);
  }

  /* ---------- FeedbackBar ---------- */
  function FeedbackBar(props) {
    var sr = useState(props.rating || null), rating = sr[0], setRating = sr[1];
    var sx = useState(null), reason = sx[0], setReason = sx[1];
    var reasons = props.reasons || ['Not accurate', 'Missed the point', 'Too long', 'Unsafe or wrong tone'];
    function rate(r) { var n = rating === r ? null : r; setRating(n); setReason(null); if (props.onRate) props.onRate(n); }
    return h('div', { className: 'td-feedback' },
      h('div', { className: 'td-row', style: { gap: '2px' } },
        h('button', { type: 'button', className: 'td-iconbtn', 'aria-label': 'Copy response', onClick: props.onCopy }, h(Icon, { name: 'copy' })),
        h('button', { type: 'button', className: 'td-iconbtn', 'aria-label': 'Regenerate', onClick: props.onRetry }, h(Icon, { name: 'retry' })),
        h('button', { type: 'button', className: 'td-iconbtn', 'aria-label': 'Good response', 'aria-pressed': rating === 'up', onClick: function () { rate('up'); } }, h(Icon, { name: 'thumb' })),
        h('button', { type: 'button', className: 'td-iconbtn td-down', 'aria-label': 'Bad response', 'aria-pressed': rating === 'down', onClick: function () { rate('down'); } }, h(Icon, { name: 'thumb' }))),
      rating === 'down' && !reason ? h('div', { className: 'td-reasons', role: 'group', 'aria-label': 'What went wrong?' },
        h('span', { className: 'td-thanks' }, 'What went wrong?'),
        reasons.map(function (r) { return h('button', { key: r, type: 'button', className: 'td-chip', onClick: function () { setReason(r); if (props.onReason) props.onReason(r); } }, r); })) : null,
      (rating === 'up' || reason) ? h('span', { className: 'td-thanks', role: 'status' }, h(Icon, { name: 'check', size: 14 }), 'Thanks. This helps tune future answers.') : null);
  }

  /* ---------- FollowUps ---------- */
  function FollowUps(props) {
    return h('nav', { className: 'td-follows', 'aria-label': props.label || 'Suggested next' },
      h('span', { className: 'td-follows-label' }, props.label || 'Suggested next'),
      (props.items || []).map(function (t) { return h('button', { key: t, type: 'button', className: 'td-follow', onClick: function () { if (props.onPick) props.onPick(t); } }, h(Icon, { name: 'arrow', size: 14 }), t); }));
  }

  /* ---------- AIError ---------- */
  function AIError(props) {
    var kind = props.kind || 'failed';
    var done = props.completed || [];
    return h('section', { className: cx('td-error', kind === 'limit' && 'td-error-limit'), role: 'alert' },
      h('div', { className: 'td-error-head' }, h(Icon, { name: kind === 'limit' ? 'clock' : 'alert', size: 18 }),
        h('div', null, h('p', { className: 'td-error-title' }, props.title), props.reason ? h('p', { className: 'td-error-reason' }, props.reason) : null)),
      done.length || props.failedStep ? h('div', { className: 'td-kept' },
        h('p', { className: 'td-kept-label' }, 'Kept from this run'),
        h('ul', null, done.map(function (d) { return h('li', { key: d }, h(Icon, { name: 'check', size: 14 }), d); }),
          props.failedStep ? h('li', { className: 'td-kept-failed' }, h(Icon, { name: 'x', size: 14 }), props.failedStep) : null)) : null,
      h('div', { className: 'td-error-foot' },
        props.primaryLabel ? h(Button, { size: 'sm', variant: 'primary', icon: kind === 'limit' ? null : 'retry', onClick: props.onPrimary }, props.primaryLabel) : null,
        props.secondaryLabel ? h(Button, { size: 'sm', onClick: props.onSecondary }, props.secondaryLabel) : null));
  }

  /* ---------- UsageMeter ---------- */
  function UsageMeter(props) {
    var used = props.used || 0, limit = props.limit || 1, unit = props.unit || 'credits';
    var ratio = Math.min(1, used / limit), pct = Math.round(ratio * 100);
    var state = ratio >= 1 ? 'full' : ratio >= 0.8 ? 'warn' : 'ok';
    return h('div', { className: cx('td-usage', state !== 'ok' && 'td-usage-' + state) },
      h('div', { className: 'td-usage-top' }, h('span', { className: 'td-grow' }, props.label || 'Usage'),
        state === 'warn' ? h(Badge, { tone: 'attention' }, 'Running low') : state === 'full' ? h(Badge, { tone: 'danger' }, 'Limit reached') : null,
        h('span', { className: 'td-num' }, pct + '%')),
      h('div', { className: 'td-track', role: 'meter', 'aria-valuemin': 0, 'aria-valuemax': limit, 'aria-valuenow': used, 'aria-label': (props.label || 'Usage') + ': ' + used + ' of ' + limit + ' ' + unit },
        h('div', { className: 'td-fill', style: { width: pct + '%' } })),
      h('div', { className: 'td-usage-note' },
        h('span', null, used.toLocaleString() + ' of ' + limit.toLocaleString() + ' ' + unit + (props.resets ? ' · resets ' + props.resets : '')),
        props.actionLabel ? h(Button, { size: 'sm', onClick: props.onAction }, props.actionLabel) : null));
  }

  /* ---------- AutonomyControl ---------- */
  var LEVELS = [
    { id: 'ask', label: 'Ask before every action', desc: 'Nothing happens until you approve it. Best while you are getting to know the agent.' },
    { id: 'risky', label: 'Ask only for risky actions', desc: 'Reads, searches and drafts run on their own. Anything that changes data or contacts people waits for you.' },
    { id: 'auto', label: 'Act, then tell me', desc: 'Runs everything it is allowed to and sends you a receipt you can undo.' }
  ];
  var autoSeq = 0;
  function AutonomyControl(props) {
    var sn = useState(function () { autoSeq += 1; return 'td-auto-' + autoSeq; }), name = sn[0];
    var sv = useState(props.value || 'risky'), val = sv[0], setVal = sv[1];
    var always = props.alwaysAsk || [];
    return h('fieldset', { className: 'td-autonomy' },
      h('legend', { className: 'td-autonomy-title' }, h(Icon, { name: 'shield' }), 'How much can ' + (props.agentName || 'the agent') + ' do on its own?'),
      LEVELS.map(function (l, i) {
        return h('label', { key: l.id, className: 'td-choice' },
          h('input', { type: 'radio', name: name, checked: val === l.id, onChange: function () { setVal(l.id); if (props.onChange) props.onChange(l.id); } }),
          h('span', { className: 'td-choice-label' }, l.label,
            h('span', { className: 'td-level', 'aria-hidden': true }, [0, 1, 2].map(function (j) { return h('i', { key: j, className: j <= i ? 'td-level-on' : '' }); }))),
          h('span', { className: 'td-choice-desc' }, l.desc));
      }),
      always.length ? h('p', { className: 'td-autonomy-note' }, h(Icon, { name: 'pause', size: 14 }), h('span', null, 'Always asks first, at any level: ', h('strong', null, always.join(', ')), '.')) : null);
  }

  /* ---------- ActionReceipt ---------- */
  function ActionReceipt(props) {
    var total = props.undoSeconds == null ? 10 : props.undoSeconds;
    var sl = useState(total), left = sl[0], setLeft = sl[1];
    var su = useState(false), undone = su[0], setUndone = su[1];
    useEffect(function () {
      if (undone || left <= 0 || !props.onUndo) return undefined;
      var id = setInterval(function () { setLeft(function (s) { return s - 1; }); }, 1000);
      return function () { clearInterval(id); };
    }, [undone, left > 0]);
    var canUndo = !!props.onUndo && !undone && left > 0;
    return h('div', { className: cx('td-receipt', undone && 'td-receipt-undone'), role: 'status' },
      h('span', { className: 'td-receipt-ico', 'aria-hidden': true }, h(Icon, { name: undone ? 'undo' : 'check', size: 14 })),
      h('div', { className: 'td-receipt-body' },
        h('p', { className: 'td-receipt-title' }, undone ? (props.undoneTitle || 'Undone') : props.title),
        h('p', { className: 'td-receipt-meta' }, [props.agent, props.time].filter(Boolean).join(' · ') + (props.onUndo && !undone && left <= 0 ? ' · Can no longer be undone' : ''))),
      props.onView && !undone ? h(Button, { size: 'sm', variant: 'ghost', onClick: props.onView }, props.viewLabel || 'View') : null,
      canUndo ? h(Button, { size: 'sm', icon: 'undo', onClick: function () { setUndone(true); props.onUndo(); } }, 'Undo', h('span', { className: 'td-num', 'aria-label': left + ' seconds left' }, left + 's')) : null,
      canUndo ? h('span', { className: 'td-receipt-timer', 'aria-hidden': true }, h('i', { style: { width: (100 * left / total) + '%' } })) : null);
  }

  /* ---------- ProvenanceMeter ---------- */
  function ProvenanceMeter(props) {
    var parts = [
      { k: 'generated', label: 'AI-generated', n: props.generated || 0 },
      { k: 'edited', label: 'Edited by you', n: props.edited || 0 },
      { k: 'human', label: 'Written by you', n: props.human || 0 }
    ];
    var total = parts.reduce(function (a, p) { return a + p.n; }, 0) || 1;
    var pcts = parts.map(function (p) { return Math.round(100 * p.n / total); });
    var summary = parts.map(function (p, i) { return p.label + ' ' + pcts[i] + '%'; }).join(', ');
    return h('div', { className: cx('td-pmeter', props.compact && 'td-pmeter-compact'), role: 'img', 'aria-label': (props.label || 'Who wrote this') + ': ' + summary },
      props.compact ? null : h('div', { className: 'td-pmeter-top' }, h('span', { className: 'td-grow' }, props.label || 'Who wrote this'), h('span', { className: 'td-num' }, total === 1 && !parts.some(function (p) { return p.n; }) ? '' : total.toLocaleString() + ' ' + (props.unit || 'words'))),
      h('div', { className: 'td-pmeter-bar', 'aria-hidden': true }, parts.map(function (p, i) { return pcts[i] ? h('span', { key: p.k, className: 'td-pmeter-' + p.k, style: { width: pcts[i] + '%' } }) : null; })),
      h('div', { className: 'td-pmeter-legend', 'aria-hidden': true }, parts.map(function (p, i) {
        return h('span', { key: p.k }, h('i', { className: 'td-pmeter-key td-pmeter-key-' + p.k }), p.label, h('span', { className: 'td-num' }, pcts[i] + '%'));
      })));
  }

  /* ---------- SuggestionBlock ---------- */
  function SuggestionBlock(props) {
    var sd = useState(props.decision || null), decision = sd[0], setDecision = sd[1];
    function decide(d, cb) { setDecision(d); if (cb) cb(); }
    return h('section', { className: cx('td-suggest', decision && 'td-suggest-' + decision), 'aria-label': 'AI suggestion' },
      h('div', { className: 'td-suggest-head' },
        h(Badge, { tone: 'agent', mark: 'agent', outline: !decision }, decision === 'accepted' ? 'AI-generated' : props.streaming ? 'AI is writing…' : 'AI suggestion'),
        props.reason && !decision ? h('span', { className: 'td-suggest-reason' }, props.reason) : null),
      props.original != null && !decision ? h('p', { className: 'td-suggest-original' }, h('span', { className: 'td-sr' }, 'Replaces: '), props.original) : null,
      decision === 'rejected' ? h('p', { className: 'td-suggest-status', role: 'status' }, h(Icon, { name: 'x', size: 14 }), 'Suggestion rejected. ' + (props.original != null ? 'The original text stays.' : 'Nothing was added.'))
        : h('div', { className: 'td-suggest-body' }, props.streaming ? h(StreamingText, { text: props.children, streaming: true }) : props.children),
      decision || props.streaming ? null : h('div', { className: 'td-suggest-actions' },
        h(Button, { size: 'sm', variant: 'primary', icon: 'check', onClick: function () { decide('accepted', props.onAccept); } }, props.acceptLabel || 'Accept'),
        props.onEdit ? h(Button, { size: 'sm', onClick: props.onEdit }, 'Edit first') : null,
        h(Button, { size: 'sm', variant: 'ghost', className: 'td-btn-danger', onClick: function () { decide('rejected', props.onReject); } }, 'Reject')));
  }

  /* ---------- MemoryNotice ---------- */
  function MemoryNotice(props) {
    var sf = useState(false), forgotten = sf[0], setForgotten = sf[1];
    return h('div', { className: cx('td-memory', forgotten && 'td-memory-forgotten'), role: 'status' },
      h(Icon, { name: forgotten ? 'x' : 'bookmark', size: 14 }),
      h('span', { className: 'td-memory-text' }, forgotten ? 'Forgotten. ' + (props.agentName || 'The agent') + ' won’t use this again.' : h('span', null, h('span', { className: 'td-memory-lead' }, props.updated ? 'Memory updated: ' : 'Remembered: '), props.memory)),
      !forgotten && props.onView ? h(Button, { size: 'sm', variant: 'ghost', onClick: props.onView }, 'Manage') : null,
      !forgotten ? h(Button, { size: 'sm', variant: 'ghost', onClick: function () { setForgotten(true); if (props.onForget) props.onForget(); } }, 'Forget') : null);
  }

  var Tandem = window.Tandem || (window.Tandem = {});
  Object.assign(Tandem, {
    Button: Button, Badge: Badge, ProvenanceBadge: ProvenanceBadge, ThinkingIndicator: ThinkingIndicator, StreamingText: StreamingText,
    AgentRun: AgentRun, ToolCall: ToolCall, Citation: Citation, SourceList: SourceList, PromptInput: PromptInput, ModelPicker: ModelPicker,
    ApprovalCard: ApprovalCard, ChoicePrompt: ChoicePrompt, Message: Message, FeedbackBar: FeedbackBar, FollowUps: FollowUps,
    AIError: AIError, UsageMeter: UsageMeter, AutonomyControl: AutonomyControl, ActionReceipt: ActionReceipt,
    ProvenanceMeter: ProvenanceMeter, SuggestionBlock: SuggestionBlock, MemoryNotice: MemoryNotice, Icon: Icon
  });
})();
