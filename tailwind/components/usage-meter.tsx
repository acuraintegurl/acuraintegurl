import * as React from 'react';
import { num } from '../lib/utils';
import { Badge } from './badge';
import { Button } from './button';
import { ProgressTrack } from './thinking-indicator';

export interface UsageMeterProps {
  label?: string;
  used: number;
  limit: number;
  unit?: string;
  resets?: string;
  actionLabel?: string;
  onAction?: () => void;
}

export function UsageMeter({ label = 'Usage', used = 0, limit = 1, unit = 'credits', resets, actionLabel, onAction }: UsageMeterProps) {
  const ratio = Math.min(1, used / (limit || 1));
  const pct = Math.round(ratio * 100);
  const state = ratio >= 1 ? 'full' : ratio >= 0.8 ? 'warn' : 'ok';
  return (
    <div className="flex max-w-[400px] flex-col gap-2 rounded-lg border border-line bg-surface-raised px-4 py-3">
      <div className="flex items-baseline gap-2">
        <span className="flex-1 text-[14px] font-semibold leading-5">{label}</span>
        {state === 'warn' ? <Badge tone="attention">Running low</Badge> : state === 'full' ? <Badge tone="danger">Limit reached</Badge> : null}
        <span className={num}>{pct}%</span>
      </div>
      <ProgressTrack
        pct={pct}
        fill={state === 'full' ? 'bg-danger' : state === 'warn' ? 'bg-attention' : 'bg-ink'}
        role="meter"
        aria-valuemin={0}
        aria-valuemax={limit}
        aria-valuenow={used}
        aria-label={`${label}: ${used} of ${limit} ${unit}`}
      />
      <div className="flex flex-wrap items-center justify-between gap-2 text-[13px] leading-5 text-ink-muted">
        <span>{used.toLocaleString()} of {limit.toLocaleString()} {unit}{resets ? ` · resets ${resets}` : ''}</span>
        {actionLabel ? <Button size="sm" onClick={onAction}>{actionLabel}</Button> : null}
      </div>
    </div>
  );
}
