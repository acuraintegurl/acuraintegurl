'use client';
// AI SDK chat — the adapter rendering real `UIMessage`-shaped data, streamed by a scripted stand-in for useChat().
// In your app, replace `useScriptedChat()` with `useChat()` from @ai-sdk/react. Everything else stays the same.
// Companies and data are fictional.
import * as React from 'react';
import { Badge, Button, FeedbackBar, FollowUps, PromptInput } from '..';
import { AIThread, type AIMessageLike, type AIPart, type ChatStatus, type ToolPresentations } from '../adapters/ai-sdk';

/** How each tool reads to a person. This is the only Tandem-specific setup an AI SDK app needs. */
const TOOLS: ToolPresentations = {
  searchWeb: { label: 'Search the web', args: (i) => `"${i?.query ?? ''}"`, output: (o) => o.results.map((r: any, n: number) => `${n + 1}. ${r.title}`).join('\n') },
  readPage: { label: 'Read the pricing pages', args: (i) => i?.url },
  createDoc: {
    label: 'Save the comparison',
    approval: (i) => ({
      title: `Create “${i.title}” in the shared Research folder?`,
      description: 'Visible to everyone in the workspace. You can delete it later.',
      risk: 'medium',
      target: 'Drive › Research (14 people)',
      preview: i.body,
      approveLabel: 'Create doc',
    }),
  },
  postSlack: {
    label: 'Share in Slack',
    approval: (i) => ({ title: `Post the summary to ${i.channel}?`, description: 'Posts as you. 42 members will be notified.', risk: 'high', target: `${i.channel} (42 members)`, preview: i.text, approveLabel: 'Post' }),
  },
};

const ANSWER_BASE = 'Notewise has the lowest business price at $18 per seat on annual billing. Minutely is $20, and Recapr works out to $23.76 after converting from euros.';
const ANSWER_SAVED = `${ANSWER_BASE} I saved the table to the Research folder.`;
const ANSWER_DENIED = `${ANSWER_BASE} I did not save anything, as you asked. The table is below if you want to copy it.`;

const user = (text: string): AIMessageLike => ({ id: `u${text.length}`, role: 'user', parts: [{ type: 'text', text }] });

/** A scripted stand-in for useChat(): emits the same message parts, in the same order, as a real agent run. */
function useScriptedChat() {
  const [messages, setMessages] = React.useState<AIMessageLike[]>([user('Compare business pricing for the three meeting-notes apps and save it for the team.')]);
  const [status, setStatus] = React.useState<ChatStatus>('submitted');
  const [error, setError] = React.useState<Error | null>(null);
  const [waiting, setWaiting] = React.useState<string | null>(null);
  const parts = React.useRef<AIPart[]>([]);
  const timers = React.useRef<number[]>([]);
  const at = (ms: number, fn: () => void) => { timers.current.push(window.setTimeout(fn, ms)); };
  React.useEffect(() => () => timers.current.forEach(clearTimeout), []);

  const emit = (next: AIPart[]) => {
    parts.current = next;
    setMessages((ms) => [...ms.filter((m) => m.id !== 'a1'), { id: 'a1', role: 'assistant', parts: next }]);
  };
  const patch = (callId: string, change: Partial<AIPart>) => emit(parts.current.map((p) => (p.toolCallId === callId ? { ...p, ...change } : p)));

  const streamText = (ANSWER: string, start: number, then: () => void) => {
    let n = 0;
    const tick = () => {
      n = Math.min(ANSWER.length, n + 4);
      const rest = parts.current.filter((p) => p.type !== 'text');
      emit([...rest, { type: 'text', text: ANSWER.slice(0, n), state: n < ANSWER.length ? 'streaming' : 'done' }]);
      if (n < ANSWER.length) at(20, tick); else then();
    };
    at(start, tick);
  };

  React.useEffect(() => {
    const reasoning = 'The user wants a like-for-like comparison.\nFirst find each pricing page.\nThen normalise to monthly USD per seat.';
    at(900, () => { setStatus('streaming'); emit([{ type: 'step-start' }, { type: 'reasoning', text: reasoning.split('\n')[0], state: 'streaming' }]); });
    at(1700, () => emit([{ type: 'step-start' }, { type: 'reasoning', text: reasoning, state: 'streaming' }]));
    at(2500, () => emit([{ type: 'step-start' }, { type: 'reasoning', text: reasoning, state: 'done' },
      { type: 'tool-searchWeb', toolCallId: 't1', state: 'input-available', input: { query: 'meeting notes app business pricing' } }]));
    at(3700, () => patch('t1', { state: 'output-available', output: { results: [{ title: 'Notewise pricing' }, { title: 'Minutely plans' }, { title: 'Recapr for teams' }] } }));
    at(4100, () => emit([...parts.current,
      { type: 'source-url', sourceId: 's1', url: 'https://notewise.example/pricing', title: 'Notewise pricing' },
      { type: 'source-url', sourceId: 's2', url: 'https://minutely.example/plans', title: 'Minutely plans' },
      { type: 'source-url', sourceId: 's3', url: 'https://recapr.example/teams', title: 'Recapr for teams' },
      { type: 'step-start' }, { type: 'tool-readPage', toolCallId: 't2', state: 'input-available', input: { url: 'recapr.example/teams' } }]));
    at(5200, () => patch('t2', { state: 'output-error', errorText: 'Timed out after 10s. Used the cached copy from Dec 9 instead.' }));
    at(5600, () => {
      emit([...parts.current, { type: 'step-start' }, { type: 'tool-createDoc', toolCallId: 't3', state: 'approval-requested', approval: { id: 'ap1' },
        input: { title: 'Meeting-notes pricing, Dec 2026', body: 'Notewise $18.00 · Minutely $20.00 · Recapr $23.76 (per seat, monthly)' } }]);
      setWaiting('ap1');
    });
  }, []);

  /** Same signature as useChat()'s addToolApprovalResponse. */
  const addToolApprovalResponse = ({ id, approved }: { id: string; approved: boolean }) => {
    if (id !== waiting) return;
    setWaiting(null);
    patch('t3', { state: approved ? 'approval-responded' : 'output-denied', approval: { id, approved } });
    if (approved) at(900, () => patch('t3', { state: 'output-available', output: 'Created: drive.example/d/8f2k', approval: { id, approved: true } }));
    streamText(approved ? ANSWER_SAVED : ANSWER_DENIED, approved ? 1300 : 500, () => setStatus('ready'));
  };
  const stop = () => { timers.current.forEach(clearTimeout); setStatus('ready'); };
  const regenerate = () => { setError(null); setStatus('ready'); };
  const failNext = () => { setMessages((ms) => [...ms, user('Also post it to #design-team')]); setStatus('submitted'); at(1200, () => { setStatus('error'); setError(new Error('The model provider returned 529 (overloaded). Nothing was posted.')); }); };
  return { messages, status, error, addToolApprovalResponse, stop, regenerate, failNext };
}

export function AISDKChat() {
  const { messages, status, error, addToolApprovalResponse, stop, regenerate, failNext } = useScriptedChat();
  const busy = status === 'submitted' || status === 'streaming';
  const endRef = React.useRef<HTMLDivElement>(null);
  React.useEffect(() => { const el = endRef.current?.parentElement; if (el) el.scrollTo({ top: el.scrollHeight, behavior: 'smooth' }); }, [messages, status]);
  return (
    <div className="grid h-dvh grid-rows-[auto_1fr_auto]">
      <header className="flex flex-wrap items-center gap-3 border-b border-line px-6 py-3">
        <span aria-hidden="true" className="mr-2 size-3 rounded-full bg-agent shadow-[9px_0_0_-1px_var(--color-human)]" />
        <h1 className="m-0 text-heading font-semibold">AI SDK chat</h1>
        <Badge tone="agent">useChat() → Tandem</Badge>
        <span className="hidden text-[13px] leading-5 text-ink-muted md:inline">Every part type and tool state, rendered by <code className="font-mono text-mono-small">adapters/ai-sdk</code></span>
        <span className="flex-1" />
        <Button size="sm" icon="retry" onClick={() => window.dispatchEvent(new Event('tandem-replay'))}>Replay demo</Button>
      </header>
      <div className="min-h-0 overflow-y-auto">
        <div className="mx-auto flex max-w-[760px] flex-col gap-6 px-6 py-10">
          <AIThread
            messages={messages}
            status={status}
            error={error}
            tools={TOOLS}
            onApprovalResponse={addToolApprovalResponse}
            onRetry={regenerate}
            runTitle={(m) => (m.id === 'a1' ? 'Compare business pricing' : undefined)}
            author="Research agent"
            footer={(_, done) => (done ? <FeedbackBar /> : null)}
          />
          {status === 'ready' && !error && messages.length === 2 ? (
            <FollowUps items={['Also post it to #design-team']} label="Try the error state" onPick={failNext} />
          ) : null}
          <div ref={endRef} />
        </div>
      </div>
      <div className="flex flex-col gap-2 border-t border-line px-6 py-3">
        <div className="mx-auto w-full max-w-[760px] [&>div]:max-w-none">
          <PromptInput placeholder="Message the research agent" busy={busy} onStop={stop} modes={[{ label: 'Web search', icon: 'globe', active: true }]} />
        </div>
        <span className="text-center text-[12px] leading-4 text-ink-muted">Sample data. Companies and prices are fictional.</span>
      </div>
    </div>
  );
}
