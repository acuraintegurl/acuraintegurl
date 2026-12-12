import * as React from 'react';
import { cn, Icon } from '../lib/utils';
import { Button } from './button';

export interface AIErrorProps {
  kind?: 'failed' | 'limit';
  /** Where it stopped: "Stopped at step 3 of 5". */
  title: string;
  /** The real cause, in one sentence. */
  reason?: string;
  completed?: string[];
  failedStep?: string;
  primaryLabel?: string;
  secondaryLabel?: string;
  onPrimary?: () => void;
  onSecondary?: () => void;
}

export function AIError({ kind = 'failed', title, reason, completed = [], failedStep, primaryLabel, secondaryLabel, onPrimary, onSecondary }: AIErrorProps) {
  const limit = kind === 'limit';
  return (
    <section role="alert" className="max-w-[560px] overflow-hidden rounded-lg border border-line bg-surface-raised">
      <div className={cn('flex gap-3 px-4 py-3', limit ? 'bg-attention-soft' : 'bg-danger-soft')}>
        <Icon name={limit ? 'clock' : 'alert'} size={18} className={cn('mt-0.5', limit ? 'text-attention' : 'text-danger')} />
        <div>
          <p className="m-0 text-[15px] font-semibold leading-[22px] text-ink">{title}</p>
          {reason ? <p className="mt-0.5 text-[14px] leading-5 text-ink">{reason}</p> : null}
        </div>
      </div>
      {completed.length || failedStep ? (
        <div className="px-4 pt-3">
          <p className="mb-1 text-[12px] font-medium leading-4 text-ink-muted">Kept from this run</p>
          <ul className="m-0 flex list-none flex-col gap-0.5 p-0">
            {completed.map((d) => <li key={d} className="flex items-center gap-2 text-[13px] leading-5"><Icon name="check" size={14} className="text-ink-muted" />{d}</li>)}
            {failedStep ? <li className="flex items-center gap-2 text-[13px] leading-5 text-danger"><Icon name="x" size={14} />{failedStep}</li> : null}
          </ul>
        </div>
      ) : null}
      <div className="flex flex-wrap gap-2 px-4 py-3">
        {primaryLabel ? <Button size="sm" variant="primary" icon={limit ? undefined : 'retry'} onClick={onPrimary}>{primaryLabel}</Button> : null}
        {secondaryLabel ? <Button size="sm" onClick={onSecondary}>{secondaryLabel}</Button> : null}
      </div>
    </section>
  );
}
