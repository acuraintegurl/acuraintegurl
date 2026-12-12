'use client';
import * as React from 'react';
import { cn, Dots, formatElapsed, num, Spinner, useElapsed } from '../lib/utils';
import { Button } from './button';

export interface ThinkingIndicatorProps {
  /** quiet < 3s, narrated 3–30s, estimated > 30s */
  level?: 'quiet' | 'narrated' | 'estimated';
  label?: string;
  /** What the agent is doing right now, in plain words. */
  step?: string;
  /** Seconds already elapsed. */
  elapsed?: number;
  /** Tick the elapsed timer every second. */
  live?: boolean;
  /** estimated only: e.g. "about 3 min left" */
  eta?: string;
  /** estimated only: 0–1 */
  progress?: number;
  onCancel?: () => void;
}

export function ProgressTrack({ pct, fill = 'bg-agent', ...aria }: { pct: number; fill?: string } & React.HTMLAttributes<HTMLDivElement> & Record<string, unknown>) {
  return (
    <div {...aria} className="h-1.5 overflow-hidden rounded-full bg-surface-sunken">
      <div className={cn('h-full rounded-full transition-[width] duration-400 ease-[ease] motion-reduce:transition-none', fill)} style={{ width: `${pct}%` }} />
    </div>
  );
}

export function ThinkingIndicator({ level = 'quiet', label = 'Thinking', step, elapsed = 0, live = false, eta, progress = 0, onCancel }: ThinkingIndicatorProps) {
  const sec = useElapsed(elapsed, live);
  if (level === 'estimated') {
    const pct = Math.round(Math.max(0, Math.min(1, progress)) * 100);
    return (
      <div role="status" aria-live="polite" className="flex max-w-[520px] flex-col gap-2 rounded-lg border border-line bg-surface-raised px-4 py-3">
        <div className="flex items-center gap-2">
          <Spinner />
          <span className="flex-1 font-medium text-agent">{label}</span>
          {eta ? <span className={num}>{eta}</span> : null}
          {onCancel !== undefined ? <Button size="sm" variant="ghost" onClick={onCancel}>Cancel</Button> : null}
        </div>
        <ProgressTrack pct={pct} role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={pct} aria-label={label} />
        {step ? <div className="text-[13px] leading-5 text-ink-muted">{step}</div> : null}
      </div>
    );
  }
  return (
    <span role="status" aria-live="polite" className="inline-flex items-center gap-2 text-[14px] leading-5 text-ink-muted">
      <Dots />
      <span className="font-medium text-agent">{label}</span>
      {level === 'narrated' && step ? (<><span aria-hidden="true" className="text-ink-subtle">·</span><span>{step}</span></>) : null}
      {level === 'narrated' ? <span className={num} aria-label={`${sec} seconds`}>{formatElapsed(sec)}</span> : null}
    </span>
  );
}
