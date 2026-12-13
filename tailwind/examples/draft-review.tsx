'use client';
// Draft review — co-writing a document with an agent, with provenance on every paragraph.
// Built only from Tandem components and Tailwind utilities. Company, people and sources are fictional.
import * as React from 'react';
import {
  Badge, Button, ChoicePrompt, Citation, FeedbackBar, FollowUps, Message, PromptInput, ProvenanceBadge,
  SourceList, StreamingText, ThinkingIndicator, cn, type ProvenanceKind, type Source,
} from '..';

const SOURCES: Source[] = [
  { n: 1, domain: 'docs.notewise.example', title: 'Admin interviews, Nov 2026', snippet: '31 of 40 workspace admins said a per-seat price is easier to budget for.' },
  { n: 2, domain: 'notewise.example', title: 'Pricing FAQ', snippet: 'Existing annual plans keep their current price until renewal.' },
  { n: 3, domain: 'notewise.example', title: 'Plans and pricing', snippet: 'Business: $18 per seat per month, billed annually.' },
];

type Kind = ProvenanceKind;
interface Para { id: string; kind: Kind; text: string }

const START: Para[] = [
  { id: 'p1', kind: 'edited', text: 'From March 1, every Notewise plan is priced per seat. You pay for the people who use Notewise, not for how many meetings they record.' },
  { id: 'p2', kind: 'human', text: 'We made the change because you asked for it. Most admins we interviewed said a per-seat price is easier to budget for than usage tiers[1].' },
  { id: 'p3', kind: 'generated', text: 'Business now costs $18 per seat per month on annual billing[3]. Recording limits are gone on every paid plan, and transcripts stay searchable for as long as you are a customer.' },
];

const CLOSING: Record<string, string> = {
  reassure: 'If you are already on an annual plan, nothing changes until your renewal date. Your price stays the same, and we will email you 30 days before anything moves[2]. Questions? Reply to this email and a person will answer.',
  annual: 'The simplest way to save is the annual plan: Business is $18 per seat per month when billed yearly[3]. You can switch at any time from Settings, then Billing.',
  questions: 'We would love to hear what you think. Reply to this email, or join the open Q&A on March 3, where the product team will answer anything about the new plans.',
  shorter: 'Already on an annual plan? Your price stays the same until renewal[2]. Reply to this email with any questions.',
  warmer: 'If you are already with us on an annual plan, thank you, and relax: your price does not change until renewal[2]. We will email you 30 days before anything moves. If you have questions, just reply. A real person reads every one.',
};
const CHOICES = [
  { key: 'reassure', label: 'Reassure existing customers', description: 'Say current plans keep their price until renewal', recommended: true },
  { key: 'annual', label: 'Promote the annual plan', description: 'Point people to the cheaper yearly price' },
  { key: 'questions', label: 'Invite questions', description: 'Offer reply-to-email and an open Q&A' },
];
const FOLLOW = ['Make it shorter', 'Make it warmer', 'Check every claim has a source'];

/** Renders "text[2] more" with live citation markers. */
function Cited({ text }: { text: string }) {
  return (
    <>
      {text.split(/(\[\d\])/).map((part, i) => {
        const m = /^\[(\d)\]$/.exec(part);
        return m ? <Citation key={i} n={+m[1]} source={SOURCES[+m[1] - 1]} /> : <React.Fragment key={i}>{part}</React.Fragment>;
      })}
    </>
  );
}
const plain = (t: string) => t.replace(/\[\d\]/g, '');
const words = (t: string) => plain(t).trim().split(/\s+/).filter(Boolean).length;

type Entry =
  | { id: number; k: 'agent'; text: string; feedback?: boolean }
  | { id: number; k: 'user'; text: string }
  | { id: number; k: 'choice' }
  | { id: number; k: 'follow' };
type NewEntry = Entry extends infer E ? (E extends Entry ? Omit<E, 'id'> : never) : never;

/** Share of the document by who wrote it: the provenance meter in the header. */
function ProvenanceMeter({ paras }: { paras: Para[] }) {
  const done = paras.filter((p) => p.kind !== 'suggested');
  const total = done.reduce((n, p) => n + words(p.text), 0) || 1;
  const share = (k: Kind) => Math.round((100 * done.filter((p) => p.kind === k).reduce((n, p) => n + words(p.text), 0)) / total);
  const parts = [
    { k: 'generated' as const, label: 'AI-generated', cls: 'bg-agent', pct: share('generated') },
    { k: 'edited' as const, label: 'Edited by you', cls: 'bg-human/55', pct: share('edited') },
    { k: 'human' as const, label: 'Written by you', cls: 'bg-human', pct: share('human') },
  ];
  return (
    <div className="hidden min-w-[260px] flex-col gap-1 md:flex" aria-label="Who wrote this draft">
      <div className="flex h-1.5 gap-0.5 overflow-hidden rounded-full" aria-hidden="true">
        {parts.map((p) => <span key={p.k} className={cn('h-full transition-[width] duration-400 motion-reduce:transition-none', p.cls)} style={{ width: `${p.pct}%` }} />)}
      </div>
      <div className="flex gap-3 font-mono text-mono-small text-ink-muted tabular-nums">
        {parts.map((p) => <span key={p.k} className="flex items-center gap-1"><i className={cn('size-1.5 rounded-full', p.cls)} />{p.label} {p.pct}%</span>)}
      </div>
    </div>
  );
}

function Paragraph({ p, streaming, chars, onAccept, onReject, onChange }: {
  p: Para; streaming: boolean; chars: number;
  onAccept: () => void; onReject: () => void; onChange: (text: string) => void;
}) {
  const [editing, setEditing] = React.useState(false);
  const [draft, setDraft] = React.useState(p.text);
  const suggested = p.kind === 'suggested';
  const rail = suggested ? '' : p.kind === 'generated' ? 'border-agent' : 'border-human';
  const save = () => { setEditing(false); if (draft.trim() !== p.text) onChange(draft.trim()); };
  return (
    <div className={cn('group flex flex-col gap-2', suggested ? 'rounded-md border border-dashed border-agent bg-agent-soft/50 p-4' : cn('border-l-2 pl-4', rail))}>
      <div className="flex min-h-7 items-center gap-2">
        <ProvenanceBadge kind={p.kind} label={suggested ? (streaming ? 'AI is writing…' : 'AI suggestion') : undefined} />
        {!suggested && !editing ? (
          <Button size="sm" variant="ghost" className="opacity-0 group-hover:opacity-100 focus-visible:opacity-100" onClick={() => { setDraft(p.text); setEditing(true); }}>Edit</Button>
        ) : null}
      </div>
      {editing ? (
        <div className="flex flex-col gap-2">
          <textarea
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            rows={4}
            aria-label="Edit paragraph"
            className="w-full resize-y rounded-sm border border-line-strong bg-surface-raised px-3 py-2 text-[17px] leading-7 focus:border-ink focus:outline-none"
          />
          <div className="flex gap-2"><Button size="sm" variant="primary" onClick={save}>Done</Button><Button size="sm" variant="ghost" onClick={() => setEditing(false)}>Cancel</Button></div>
        </div>
      ) : (
        <div className="text-[17px] leading-7">
          {suggested && streaming ? <StreamingText text={plain(p.text).slice(0, chars)} streaming /> : <p className="m-0"><Cited text={p.text} /></p>}
        </div>
      )}
      {suggested && !streaming ? (
        <div className="flex flex-wrap gap-2">
          <Button size="sm" variant="primary" icon="check" onClick={onAccept}>Accept</Button>
          <Button size="sm" variant="danger" onClick={onReject}>Reject</Button>
        </div>
      ) : null}
    </div>
  );
}

export function DraftReview() {
  const [paras, setParas] = React.useState<Para[]>(START);
  const [log, setLog] = React.useState<Entry[]>([
    { id: 1, k: 'agent', text: 'I drafted the first and third paragraphs from your pricing page. The second is yours. Want me to write the closing paragraph?', feedback: true },
    { id: 2, k: 'choice' },
  ]);
  const [thinking, setThinking] = React.useState<{ step: string; started: number } | null>(null);
  const [stream, setStream] = React.useState<{ chars: number; total: number } | null>(null);
  const seq = React.useRef(3);
  const timers = React.useRef<number[]>([]);
  const threadRef = React.useRef<HTMLDivElement>(null);
  const later = (ms: number, fn: () => void) => { timers.current.push(window.setTimeout(fn, ms)); };
  React.useEffect(() => () => timers.current.forEach(clearTimeout), []);
  const push = (...e: NewEntry[]) => setLog((l) => [...l.filter((x) => x.k !== 'follow'), ...e.map((x) => ({ ...x, id: seq.current++ }) as Entry)]);
  // Keep the newest message in view. Scrolls only the thread, never the page.
  React.useEffect(() => { const el = threadRef.current; if (el) el.scrollTo({ top: el.scrollHeight, behavior: 'smooth' }); }, [log.length, thinking]);

  // Streaming the suggestion into the document.
  React.useEffect(() => {
    if (!stream) return;
    if (stream.chars >= stream.total) {
      setStream(null);
      push({ k: 'agent', text: 'Added a closing paragraph to the draft as a suggestion. Accept it, edit it after accepting, or ask me for changes.' }, { k: 'follow' });
      return;
    }
    const id = window.setTimeout(() => setStream((s) => s && { ...s, chars: Math.min(s.total, s.chars + 3) }), 18);
    return () => clearTimeout(id);
  }, [stream]);

  const busy = !!thinking || !!stream;
  const think = (steps: string[], then: () => void) => {
    const started = Date.now();
    steps.forEach((step, i) => later(i * 1000, () => setThinking({ step, started })));
    later(steps.length * 1000, () => { setThinking(null); then(); });
  };
  const writeClosing = (key: string) => {
    const text = CLOSING[key];
    setParas((ps) => [...ps.filter((p) => p.id !== 'close'), { id: 'close', kind: 'suggested', text }]);
    setStream({ chars: 0, total: plain(text).length });
  };
  const choose = (label: string) => {
    const key = CHOICES.find((c) => c.label === label)?.key ?? 'reassure';
    think(['Reading your draft', 'Checking the pricing FAQ', 'Writing the closing paragraph'], () => writeClosing(key));
  };
  const follow = (t: string) => {
    push({ k: 'user', text: t });
    const hasClose = paras.some((p) => p.id === 'close');
    if (t === FOLLOW[2]) {
      think(['Checking 5 claims against 3 sources'], () => push({ k: 'agent', text: 'Every factual claim has a source. The interview figure comes from your admin research[1], the renewal promise from the pricing FAQ[2], and the price from the live pricing page[3].', feedback: true }, { k: 'follow' }));
    } else if (hasClose) {
      think(['Rewriting the closing paragraph'], () => writeClosing(t === FOLLOW[0] ? 'shorter' : 'warmer'));
    } else {
      push({ k: 'agent', text: 'There is no closing paragraph yet. Pick a direction first.' }, { k: 'choice' });
    }
  };
  const stop = () => {
    timers.current.forEach(clearTimeout); timers.current = [];
    setThinking(null);
    if (stream) {
      setParas((ps) => ps.map((p) => (p.id === 'close' ? { ...p, text: plain(p.text).slice(0, stream.chars).trimEnd() + '…' } : p)));
      setStream(null);
      push({ k: 'agent', text: 'Stopped. I kept what I had written so far as a suggestion.' }, { k: 'follow' });
    }
  };
  const accept = (id: string) => {
    setParas((ps) => ps.map((p) => (p.id === id ? { ...p, kind: 'generated' } : p)));
    push({ k: 'agent', text: 'Accepted. The paragraph is now marked AI-generated. If you edit it, it becomes Edited by you.' }, { k: 'follow' });
  };
  const reject = (id: string) => {
    setParas((ps) => ps.filter((p) => p.id !== id));
    push({ k: 'agent', text: 'Removed the suggestion. Want a different direction?' }, { k: 'choice' });
  };
  const change = (id: string, text: string) =>
    setParas((ps) => ps.map((p) => (p.id === id ? { ...p, text, kind: p.kind === 'generated' ? 'edited' : p.kind } : p)));
  const submit = (text: string) => {
    push({ k: 'user', text });
    think(['Reading your message'], () => push({ k: 'agent', text: 'This demo only follows the scripted choices. In your product, the agent replies here.' }, { k: 'follow' }));
  };

  const lastFollow = [...log].reverse().find((e) => e.k === 'follow')?.id;

  return (
    <div className="grid min-h-dvh grid-rows-[auto_1fr] lg:h-dvh">
      <header className="flex flex-wrap items-center gap-3 border-b border-line bg-surface px-6 py-3">
        <span aria-hidden="true" className="mr-2 size-3 rounded-full bg-agent shadow-[9px_0_0_-1px_var(--color-human)]" />
        <h1 className="m-0 min-w-0 truncate text-heading font-semibold">Per-seat pricing announcement</h1>
        <Badge>Draft</Badge>
        <span className="flex-1" />
        <ProvenanceMeter paras={paras} />
        <Button size="sm" icon="retry" onClick={() => window.dispatchEvent(new Event('tandem-replay'))}>Replay demo</Button>
      </header>
      <div className="grid min-h-0 lg:grid-cols-[minmax(0,1fr)_420px]">
        <main className="min-h-0 overflow-y-auto">
          <article className="mx-auto flex max-w-[680px] flex-col gap-6 px-6 py-12">
            <div className="flex flex-col gap-2">
              <span className="text-label font-medium text-ink-muted">Customer email · to 2,140 workspace admins</span>
              <h2 className="m-0 text-[32px] font-semibold leading-9 tracking-[-0.02em] sm:text-display">Why we are moving to per-seat pricing</h2>
            </div>
            {paras.map((p) => (
              <Paragraph
                key={p.id + (p.kind === 'suggested' ? '-s' : '')}
                p={p}
                streaming={p.id === 'close' && !!stream}
                chars={stream?.chars ?? 0}
                onAccept={() => accept(p.id)}
                onReject={() => reject(p.id)}
                onChange={(t) => change(p.id, t)}
              />
            ))}
            <section className="flex flex-col gap-2 border-t border-line pt-6">
              <h3 className="m-0 text-label font-medium text-ink-muted">Sources</h3>
              <SourceList sources={SOURCES} />
            </section>
          </article>
        </main>
        <aside aria-label="Writing assistant" className="flex min-h-0 flex-col border-line bg-surface-raised max-lg:border-t lg:border-l">
          <div className="flex items-center gap-2 border-b border-line px-4 py-3">
            <span className="flex-1 text-[14px] font-semibold leading-5">Writing assistant</span>
            <Badge tone="agent" mark="agent">Reads this draft only</Badge>
          </div>
          <div ref={threadRef} className="flex min-h-0 flex-1 flex-col gap-4 overflow-y-auto px-4 py-4 [&>section]:max-w-none">
            {log.map((e) => {
              if (e.k === 'user') return <Message key={e.id} role="user">{e.text}</Message>;
              if (e.k === 'agent') return (
                <Message key={e.id} role="assistant" author="Writing assistant" provenance="generated" footer={e.feedback ? <FeedbackBar /> : null}>
                  <p><Cited text={e.text} /></p>
                </Message>
              );
              if (e.k === 'choice') return (
                <ChoicePrompt key={e.id} agentName="Writing assistant" question="What should the closing paragraph do?" options={CHOICES} onSubmit={(o) => choose(o.label)} onSkip={() => choose(CHOICES[0].label)} />
              );
              return e.id === lastFollow && !busy ? <FollowUps key={e.id} items={FOLLOW} label="Ask for changes" onPick={follow} /> : null;
            })}
            {thinking ? <ThinkingIndicator key={thinking.started} level="narrated" label="Writing" step={thinking.step} live /> : null}
          </div>
          <div className="flex flex-col gap-2 border-t border-line p-3">
            <PromptInput placeholder="Ask for a change to the draft" busy={busy} onSubmit={submit} onStop={stop} />
            <span className="text-center text-[12px] leading-4 text-ink-muted">Sample data. The company, people and sources are fictional.</span>
          </div>
        </aside>
      </div>
    </div>
  );
}
