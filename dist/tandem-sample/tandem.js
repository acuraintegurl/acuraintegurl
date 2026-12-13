/* Tandem free sample — 11 components. Full kit: Core, Pro and Team licences. */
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

  var Tandem = window.Tandem || (window.Tandem = {});
  Object.assign(Tandem, { Button: Button, Badge: Badge, ProvenanceBadge: ProvenanceBadge, ThinkingIndicator: ThinkingIndicator, AgentRun: AgentRun, ToolCall: ToolCall, Citation: Citation, SourceList: SourceList, ApprovalCard: ApprovalCard, AIError: AIError, ActionReceipt: ActionReceipt, Icon: Icon });
})();
