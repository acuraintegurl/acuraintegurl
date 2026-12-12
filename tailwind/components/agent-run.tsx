'use client';
import * as React from 'react';
import { cn, focusRing, formatElapsed, Icon, num, Spinner, useElapsed } from '../lib/utils';
import { Button } from './button';
import { ToolCall, type ToolCallProps } from './tool-call';

type StepStatus = 'pending' | 'active' | 'waiting' | 'done' | 'error';
export interface AgentStep { label: string; status?: StepStatus; detail?: string; duration?: string; tools?: ToolCallProps[] }
export interface AgentRunProps {
  /** What the person asked for. */
  title: string;
  steps: AgentStep[];
  elapsed?: number;
  live?: boolean;
  onStop?: () => void;
  defaultOpen?: boolean;
}

const SEG: Record<StepStatus, string> = { pending: 'bg-surface-sunken', done: 'bg-ink-muted', active: 'bg-agent', waiting: 'bg-attention', error: 'bg-danger' };
const ROW: Partial<Record<StepStatus, string>> = { active: 'bg-agent-soft', waiting: 'bg-attention-soft' };
const WORD: Record<StepStatus, string> = { done: 'done', active: 'in progress', waiting: 'waiting for you', error: 'failed', pending: 'not started' };

export const StopSquare = () => <span aria-hidden="true" className="size-2.5 rounded-[2px] bg-current" />;

function StepIcon({ status }: { status: StepStatus }) {
  if (status === 'done') return <Icon name="check" className="text-ink-muted" />;
  if (status === 'active') return <Spinner />;
  if (status === 'waiting') return <Icon name="pause" className="text-attention" />;
  if (status === 'error') return <Icon name="x" className="text-danger" />;
  return <span className="size-3 rounded-full shadow-[inset_0_0_0_1.5px_var(--color-ink-subtle)]" />;
}

export function AgentRun({ title, steps = [], elapsed = 0, live, onStop, defaultOpen }: AgentRunProps) {
  const [open, setOpen] = React.useState(defaultOpen !== false);
  let idx = 0;
  steps.forEach((s, i) => { if ((s.status || 'pending') !== 'pending') idx = i + 1; });
  const running = steps.some((s) => s.status === 'active');
  const sec = useElapsed(elapsed, !!live && running);
  const failed = steps.some((s) => s.status === 'error');
  const waiting = steps.some((s) => s.status === 'waiting');
  const allDone = steps.length > 0 && steps.every((s) => s.status === 'done');
  const headIco = failed ? <Icon name="alert" className="text-danger" /> : waiting ? <Icon name="pause" className="text-attention" /> : allDone ? <Icon name="check" className="text-ink-muted" /> : <Spinner />;
  const meta = allDone ? `Done in ${formatElapsed(sec)}` : `Step ${Math.max(1, idx)} of ${steps.length} · ${formatElapsed(sec)}`;

  return (
    <section aria-label={title} className="max-w-[560px] overflow-hidden rounded-lg border border-line bg-surface-raised">
      <div className="flex items-center gap-2 px-4 py-3">
        {headIco}
        <span className="min-w-0 flex-1 truncate text-[15px] font-semibold leading-[22px]">{title}</span>
        <span role="status" className="whitespace-nowrap text-[13px] text-ink-muted">{meta}</span>
        {running && onStop !== undefined ? <Button size="sm" onClick={onStop}><StopSquare />Stop</Button> : null}
      </div>
      <div aria-hidden="true" className="flex gap-[3px] px-4 pb-3">
        {steps.map((s, i) => <span key={i} className={cn('h-1 flex-1 rounded-full', SEG[s.status || 'pending'])} />)}
      </div>
      {open ? (
        <ol className="m-0 list-none border-t border-line pb-2 pt-1">
          {steps.map((s, i) => {
            const st = s.status || 'pending';
            return (
              <li key={i} className={cn('grid grid-cols-[20px_1fr_auto] items-start gap-x-3 gap-y-1 px-4 py-2', ROW[st])}>
                <span className="grid size-5 place-items-center"><StepIcon status={st} /></span>
                <span className={cn('text-[14px] leading-5', st === 'pending' && 'text-ink-muted')}>
                  {s.label}
                  <span className="sr-only">, {WORD[st]}</span>
                </span>
                <span className={num}>{s.duration || ''}</span>
                {s.detail ? <span className="col-[2/4] text-[13px] leading-5 text-ink-muted">{s.detail}</span> : null}
                {s.tools && s.tools.length ? (
                  <span className="col-[2/4] mt-0.5 flex flex-col gap-1">{s.tools.map((t, j) => <ToolCall key={j} {...t} />)}</span>
                ) : null}
              </li>
            );
          })}
        </ol>
      ) : null}
      <button
        type="button"
        aria-expanded={open}
        onClick={() => setOpen(!open)}
        className={cn('flex w-full cursor-pointer items-center gap-1 border-t border-line px-4 py-2 text-[13px] text-ink-muted', focusRing)}
      >
        <Icon name={open ? 'down' : 'chevron'} size={14} />
        {open ? 'Hide steps' : `Show all ${steps.length} steps`}
      </button>
    </section>
  );
}
