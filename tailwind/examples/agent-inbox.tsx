'use client';
// Agent inbox — one place for a team's background agents: what needs a person, what is running, what finished or failed.
// Built only from Tandem components and Tailwind utilities. Companies, people and numbers are fictional.
import * as React from 'react';
import {
  AIError, ActionReceipt, AgentRun, ApprovalCard, AutonomyControl, Badge, Button, ChoicePrompt, ThinkingIndicator, UsageMeter, cn,
  type AgentStep, type ToolCallProps,
} from '..';

interface RunDef { id: string; title: string; agent: string; steps: { label: string; tools?: ToolCallProps[]; detail?: string }[] }
interface Run extends RunDef { at: number; elapsed: number }
type DoneItem =
  | { id: string; t: 'done'; run: Run; when: string }
  | { id: string; t: 'failed'; run: Run; reason: string; when: string; stoppedByYou?: boolean }
  | { id: string; t: 'limit'; when: string }
  | { id: string; t: 'receipt'; agent: string; title: string; when: string; undo: number };

const CHURN: RunDef = {
  id: 'churn', title: 'Weekly churn report', agent: 'Analytics agent',
  steps: [
    { label: 'Pull cancellations from billing', tools: [{ name: 'billing.query', args: 'cancelled_at >= 2026-12-06', status: 'done', duration: '1.2s', output: '23 cancellations · 4 downgrades' }] },
    { label: 'Match accounts to support history', tools: [{ name: 'support.search', args: '27 accounts', status: 'done', duration: '3.4s', output: '61 tickets across 19 accounts' }] },
    { label: 'Group reasons and draft the summary', detail: 'Clustering 61 ticket summaries' },
    { label: 'Chart the trend against last quarter' },
    { label: 'Post to #revenue' },
  ],
};
const CRM: RunDef = {
  id: 'crm', title: 'Sync trial sign-ups to the CRM', agent: 'Ops agent',
  steps: [{ label: 'Read new trial sign-ups' }, { label: 'Enrich with company size' }, { label: 'Create CRM contacts' }, { label: 'Notify the account owner' }],
};
const REFUND: RunDef = {
  id: 'refund', title: 'Refund Halvorsen Studio', agent: 'Support agent',
  steps: [{ label: 'Issue the $1,240 refund' }, { label: 'Email the receipt to the customer' }, { label: 'Close ticket #4471' }],
};
const SAMPLE: RunDef = {
  id: 'calls500', title: 'Summarise the first 500 sales calls', agent: 'Research agent',
  steps: [{ label: 'Load 500 transcripts' }, { label: 'Summarise each call' }, { label: 'Find recurring objections' }, { label: 'Write the brief' }],
};
const TAGS: Run = {
  id: 'tags', title: 'Tag new support tickets', agent: 'Support agent', at: 3, elapsed: 161,
  steps: [{ label: 'Read 48 new tickets' }, { label: 'Tag by product area', tools: [{ name: 'support.tag', args: '48 tickets', status: 'done', duration: '6.0s', output: 'billing 14 · recording 11 · integrations 9 · other 14' }] }, { label: 'Route urgent ones to on-call' }],
};

function toSteps(r: Run, status: 'running' | 'failed' | 'done'): AgentStep[] {
  return r.steps.map((s, i) => ({
    label: s.label,
    detail: i === r.at && status === 'running' ? s.detail : undefined,
    tools: i <= r.at ? s.tools : undefined,
    status: i < r.at || status === 'done' ? 'done' : i === r.at ? (status === 'failed' ? 'error' : 'active') : 'pending',
  }));
}

function Column({ title, count, tone, children }: { title: string; count: number; tone?: 'attention' | 'agent'; children: React.ReactNode }) {
  return (
    <section aria-label={title} className="flex min-w-0 flex-col gap-3">
      <h2 className="m-0 flex items-center gap-2 text-[14px] font-semibold leading-5">
        {title}
        <Badge tone={count ? tone : 'neutral'}>{count}</Badge>
      </h2>
      <div className="flex flex-col gap-3 [&>*>section]:max-w-none [&>*>div]:max-w-none">{children}</div>
      {count === 0 ? <p className="m-0 rounded-lg border border-dashed border-line px-4 py-6 text-center text-[13px] leading-5 text-ink-muted">Nothing here</p> : null}
    </section>
  );
}

/** Who and when, above each inbox item. */
function Item({ agent, when, children, fading }: { agent: string; when: string; children: React.ReactNode; fading?: boolean }) {
  return (
    <div className={cn('flex flex-col gap-1.5 transition-opacity duration-500 motion-reduce:transition-none', fading && 'opacity-50')}>
      <span className="flex items-center gap-1.5 text-[12px] leading-4 text-ink-muted">
        <i aria-hidden="true" className="size-[7px] rounded-full bg-agent" />
        <span className="font-medium text-ink">{agent}</span> · {when}
      </span>
      {children}
    </div>
  );
}

export function AgentInbox() {
  const [running, setRunning] = React.useState<Run[]>([{ ...CHURN, at: 2, elapsed: 74 }]);
  const [done, setDone] = React.useState<DoneItem[]>([
    { id: 'arch', t: 'receipt', agent: 'Support agent', title: 'Archived 112 resolved tickets', when: '5 min ago', undo: 0 },
    { id: 'crm-f', t: 'failed', run: { ...CRM, at: 2, elapsed: 48 }, reason: 'The CRM rejected the request: its API token expired yesterday.', when: '12 min ago' },
    { id: 'lim', t: 'limit', when: '40 min ago' },
    { id: 'tags-d', t: 'done', run: TAGS, when: '1 h ago' },
  ]);
  const [needs, setNeeds] = React.useState(['refund', 'crm-update', 'dupes']);
  const [resolved, setResolved] = React.useState<string[]>([]);
  const [transcribe, setTranscribe] = React.useState<number | null>(0.34);
  const credits = 8120;
  const [perms, setPerms] = React.useState(false);

  // Advance every running agent one step at a time; move finished runs to Done.
  React.useEffect(() => {
    const id = window.setInterval(() => {
      setRunning((rs) => {
        const next: Run[] = [];
        rs.forEach((r) => {
          const n = { ...r, at: r.at + 1, elapsed: r.elapsed + 3 };
          if (n.at >= n.steps.length) setDone((d) => [{ id: `${r.id}-${Date.now()}`, t: 'done', run: n, when: 'just now' }, ...d]);
          else next.push(n);
        });
        return next;
      });
      setTranscribe((p) => (p === null ? null : Math.min(0.97, p + 0.03)));
    }, 3200);
    return () => clearInterval(id);
  }, []);

  const start = (def: RunDef, at = 0) => setRunning((rs) => [{ ...def, at, elapsed: 0 }, ...rs.filter((r) => r.id !== def.id)]);
  const resolve = (id: string, then?: () => void) => {
    setResolved((r) => [...r, id]);
    then?.();
    window.setTimeout(() => setNeeds((n) => n.filter((x) => x !== id)), 1600);
  };
  const stopRun = (r: Run) => {
    setRunning((rs) => rs.filter((x) => x.id !== r.id));
    setDone((d) => [{ id: `${r.id}-stop`, t: 'failed', run: r, reason: 'You stopped this run. Nothing after this step ran.', when: 'just now', stoppedByYou: true }, ...d]);
  };
  const retry = (item: DoneItem & { t: 'failed' }) => { setDone((d) => d.filter((x) => x.id !== item.id)); start(item.run, item.run.at); };

  const open = needs.filter((n) => !resolved.includes(n)).length;
  const live = running.length + (transcribe === null ? 0 : 1);

  return (
    <div className="min-h-dvh">
      <header className="flex flex-wrap items-center gap-3 border-b border-line px-6 py-3">
        <span aria-hidden="true" className="mr-2 size-3 rounded-full bg-agent shadow-[9px_0_0_-1px_var(--color-human)]" />
        <h1 className="m-0 text-heading font-semibold">Agent inbox</h1>
        <span className="text-[13px] leading-5 text-ink-muted">Acme Design workspace · 4 agents</span>
        <span className="flex-1" />
        <Button size="sm" icon="retry" onClick={() => window.dispatchEvent(new Event('tandem-replay'))}>Replay demo</Button>
        <Button size="sm" aria-expanded={perms} onClick={() => setPerms(!perms)}>Agent permissions</Button>
        <Button size="sm" variant="primary" icon="plus" onClick={() => start(SAMPLE)}>New task</Button>
      </header>

      <div className="mx-auto flex max-w-[1320px] flex-col gap-8 px-6 py-8">
        {perms ? (
          <div className="grid gap-4 md:grid-cols-2 [&>fieldset]:max-w-none">
            <AutonomyControl agentName="the Ops agent" value="risky" alwaysAsk={['payments and refunds', 'deleting records', 'emailing customers']} />
            <AutonomyControl agentName="the Support agent" value="auto" alwaysAsk={['payments and refunds', 'closing tickets marked urgent']} />
          </div>
        ) : null}
        <div className="grid gap-4 md:grid-cols-[minmax(0,1fr)_minmax(0,360px)] md:items-end">
          <div className="flex flex-col gap-1">
            <p className="m-0 text-title font-semibold">{open ? `${open} ${open === 1 ? 'thing needs' : 'things need'} you` : 'You are all caught up'}</p>
            <p className="m-0 text-[14px] leading-5 text-ink-muted">Agents pause and wait here before anything risky. {live} running in the background.</p>
          </div>
          <div className="[&>div]:max-w-none">
            <UsageMeter label="Agent credits" used={credits} limit={10000} resets="Jan 1" actionLabel="Add credits" />
          </div>
        </div>

        <div className="grid gap-8 lg:grid-cols-3 lg:gap-6">
          <Column title="Needs you" count={open} tone="attention">
            {needs.includes('refund') ? (
              <Item agent="Support agent" when="2 min ago" fading={resolved.includes('refund')}>
                <ApprovalCard
                  risk="high"
                  title="Refund $1,240 to Halvorsen Studio?"
                  description="They were charged twice for December. Refunds can't be reversed."
                  action={{ tool: 'payments.refund', target: 'Invoice INV-2291 · $1,240.00', preview: 'Reason: duplicate charge (ticket #4471)' }}
                  approveLabel="Refund $1,240"
                  onApprove={() => resolve('refund', () => start(REFUND))}
                  onDeny={() => resolve('refund')}
                />
              </Item>
            ) : null}
            {needs.includes('crm-update') ? (
              <Item agent="Ops agent" when="6 min ago" fading={resolved.includes('crm-update')}>
                <ApprovalCard
                  risk="medium"
                  title="Update the owner on 38 CRM accounts?"
                  description="Moves every Nordics account from Priya to Jonas, as asked in #sales-ops."
                  action={{ tool: 'crm.update', target: '38 accounts · field: owner', preview: 'Priya Raman → Jonas Berg' }}
                  rememberLabel="Always allow owner changes"
                  onApprove={() => resolve('crm-update', () => setDone((d) => [{ id: 'own', t: 'receipt', agent: 'Ops agent', title: 'Moved 38 Nordics accounts from Priya to Jonas', when: 'just now', undo: 30 }, ...d]))}
                  onDeny={() => resolve('crm-update')}
                  onEdit={() => resolve('crm-update')}
                />
              </Item>
            ) : null}
            {needs.includes('dupes') ? (
              <Item agent="Ops agent" when="9 min ago" fading={resolved.includes('dupes')}>
                <ChoicePrompt
                  agentName="Ops agent"
                  question="Two CRM records match “Halvorsen Studio”. Which one should I keep?"
                  options={[
                    { label: 'Halvorsen Studio AS', description: '12 contacts · last activity today', recommended: true },
                    { label: 'Halvorsen Studio', description: '2 contacts · last activity March' },
                  ]}
                  onSubmit={() => resolve('dupes')}
                  onSkip={() => resolve('dupes')}
                />
              </Item>
            ) : null}
          </Column>

          <Column title="Running" count={live} tone="agent">
            {transcribe !== null ? (
              <Item agent="Research agent" when="started 8 min ago">
                <ThinkingIndicator level="estimated" label="Transcribing 14 support calls" progress={transcribe} eta={`about ${Math.max(1, Math.round((1 - transcribe) * 12))} min left`} step={`Call ${Math.min(14, Math.ceil(transcribe * 14))} of 14`} onCancel={() => setTranscribe(null)} />
              </Item>
            ) : null}
            {running.map((r) => (
              <Item key={r.id} agent={r.agent} when={r.elapsed ? 'started 1 min ago' : 'just now'}>
                <AgentRun key={r.id} title={r.title} steps={toSteps(r, 'running')} elapsed={r.elapsed} live onStop={() => stopRun(r)} />
              </Item>
            ))}
          </Column>

          <Column title="Finished" count={done.length}>
            {done.map((d) => {
              if (d.t === 'done') return (
                <Item key={d.id} agent={d.run.agent} when={d.when}>
                  <AgentRun title={d.run.title} steps={toSteps(d.run, 'done')} elapsed={d.run.elapsed} defaultOpen={false} />
                </Item>
              );
              if (d.t === 'receipt') return (
                <Item key={d.id} agent={d.agent} when={d.when}>
                  <ActionReceipt title={d.title} agent={d.agent} time={d.when} undoSeconds={d.undo} undoneTitle="Undone. All 38 accounts are back with Priya." onUndo={() => {}} onView={() => {}} />
                </Item>
              );
              if (d.t === 'limit') return (
                <Item key={d.id} agent="Research agent" when={d.when}>
                  <AIError
                    kind="limit"
                    title="Paused before starting: not enough credits"
                    reason="Summarising all 2,000 sales calls needs about 2,400 credits. You have 1,880 left this month."
                    primaryLabel="Add credits"
                    secondaryLabel="Run on the first 500 calls"
                    onSecondary={() => { setDone((x) => x.filter((i) => i.id !== d.id)); start(SAMPLE); }}
                  />
                </Item>
              );
              return (
                <Item key={d.id} agent={d.run.agent} when={d.when}>
                  <AIError
                    title={`${d.stoppedByYou ? 'Stopped' : 'Failed'} at step ${d.run.at + 1} of ${d.run.steps.length}: ${d.run.title}`}
                    reason={d.reason}
                    completed={d.run.steps.slice(0, d.run.at).map((s) => s.label)}
                    failedStep={d.run.steps[d.run.at]?.label}
                    primaryLabel={d.stoppedByYou ? 'Resume' : `Retry from step ${d.run.at + 1}`}
                    secondaryLabel={d.stoppedByYou ? undefined : 'Reconnect the CRM'}
                    onPrimary={() => retry(d)}
                    onSecondary={() => retry(d)}
                  />
                </Item>
              );
            })}
          </Column>
        </div>
        <p className="m-0 text-center text-[12px] leading-4 text-ink-muted">Sample data. Companies, people and numbers in this demo are fictional.</p>
      </div>
    </div>
  );
}
