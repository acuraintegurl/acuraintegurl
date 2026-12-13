'use client';
import * as React from 'react';
import { cn, Icon } from '../lib/utils';

export type AutonomyLevel = 'ask' | 'risky' | 'auto';
export interface AutonomyControlProps {
  agentName?: string;
  value?: AutonomyLevel;
  onChange?: (level: AutonomyLevel) => void;
  /** Actions that always need approval, at every level. */
  alwaysAsk?: string[];
}

const LEVELS: { id: AutonomyLevel; label: string; desc: string }[] = [
  { id: 'ask', label: 'Ask before every action', desc: 'Nothing happens until you approve it. Best while you are getting to know the agent.' },
  { id: 'risky', label: 'Ask only for risky actions', desc: 'Reads, searches and drafts run on their own. Anything that changes data or contacts people waits for you.' },
  { id: 'auto', label: 'Act, then tell me', desc: 'Runs everything it is allowed to and sends you a receipt you can undo.' },
];

export function AutonomyControl({ agentName, value = 'risky', onChange, alwaysAsk = [] }: AutonomyControlProps) {
  const name = `td-auto-${React.useId().replace(/:/g, '')}`;
  const [val, setVal] = React.useState<AutonomyLevel>(value);
  return (
    <fieldset className="m-0 flex min-w-0 max-w-[560px] flex-col gap-2 rounded-lg border border-line bg-surface-raised px-4 pb-4 pt-3">
      <legend className="float-left flex w-full items-center gap-2 pb-1 text-[16px] font-semibold leading-6">
        <Icon name="shield" className="text-agent" />
        How much can {agentName || 'the agent'} do on its own?
      </legend>
      {LEVELS.map((l, i) => (
        <label key={l.id} className="grid cursor-pointer grid-cols-[18px_1fr] gap-x-3 gap-y-0.5 rounded-md border border-line-strong bg-surface-raised p-3 has-checked:border-ink has-checked:shadow-[inset_0_0_0_1px_var(--color-ink)] has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-focus">
          <input type="radio" name={name} checked={val === l.id} onChange={() => { setVal(l.id); onChange?.(l.id); }} className="m-0 mt-[3px] size-4 accent-ink outline-none" />
          <span className="flex items-center gap-2 text-[14px] font-medium leading-[22px]">
            {l.label}
            <span aria-hidden="true" className="ml-auto inline-flex gap-0.5">
              {[0, 1, 2].map((j) => (
                <i key={j} className={cn('h-3 w-1.5 rounded-[2px]', j <= i ? 'bg-agent' : 'bg-surface-sunken shadow-[inset_0_0_0_1px_var(--color-line-strong)]')} />
              ))}
            </span>
          </span>
          <span className="col-start-2 text-[13px] leading-5 text-ink-muted">{l.desc}</span>
        </label>
      ))}
      {alwaysAsk.length ? (
        <p className="m-0 mt-1 flex items-start gap-2 text-[13px] leading-5 text-ink-muted">
          <Icon name="pause" size={14} className="mt-[3px] text-attention" />
          <span>Always asks first, at any level: <strong className="font-medium text-ink">{alwaysAsk.join(', ')}</strong>.</span>
        </p>
      ) : null}
    </fieldset>
  );
}
