import * as React from 'react';
import { cn, num } from '../lib/utils';

export interface ProvenanceMeterProps {
  /** Word counts (or any unit) per authorship. Accepted-unchanged AI text counts as generated. */
  generated?: number;
  edited?: number;
  human?: number;
  unit?: string;
  label?: string;
  /** No card or title: for headers and toolbars. */
  compact?: boolean;
}

const EDITED = 'bg-[color-mix(in_srgb,var(--color-human)_55%,transparent)]';
const PARTS = [
  { k: 'generated', label: 'AI-generated', bar: 'bg-agent', key: 'size-[7px] rounded-full bg-agent' },
  { k: 'edited', label: 'Edited by you', bar: EDITED, key: cn('mx-px size-1.5 rotate-45', EDITED) },
  { k: 'human', label: 'Written by you', bar: 'bg-human', key: 'mx-px size-1.5 rotate-45 bg-human' },
] as const;

export function ProvenanceMeter({ generated = 0, edited = 0, human = 0, unit = 'words', label = 'Who wrote this', compact }: ProvenanceMeterProps) {
  const counts = { generated, edited, human };
  const sum = generated + edited + human;
  const total = sum || 1;
  const pct = PARTS.map((p) => Math.round((100 * counts[p.k]) / total));
  const summary = PARTS.map((p, i) => `${p.label} ${pct[i]}%`).join(', ');
  return (
    <div role="img" aria-label={`${label}: ${summary}`} className={cn('flex max-w-[400px] flex-col', compact ? 'gap-1' : 'gap-2 rounded-lg border border-line bg-surface-raised px-4 py-3')}>
      {compact ? null : (
        <div className="flex items-baseline gap-2">
          <span className="flex-1 text-[14px] font-semibold leading-5">{label}</span>
          <span className={num}>{sum ? `${sum.toLocaleString()} ${unit}` : ''}</span>
        </div>
      )}
      <div aria-hidden="true" className="flex h-1.5 gap-0.5 overflow-hidden rounded-full bg-surface-sunken">
        {PARTS.map((p, i) => (pct[i] ? <span key={p.k} className={cn('h-full transition-[width] duration-400 ease-[ease] motion-reduce:transition-none', p.bar)} style={{ width: `${pct[i]}%` }} /> : null))}
      </div>
      <div aria-hidden="true" className="flex flex-wrap gap-x-3 gap-y-1 text-[12px] leading-4 text-ink-muted">
        {PARTS.map((p, i) => (
          <span key={p.k} className="inline-flex items-center gap-1">
            <i className={cn('shrink-0', p.key)} />
            {p.label}
            <span className="font-mono text-mono-small text-ink tabular-nums">{pct[i]}%</span>
          </span>
        ))}
      </div>
    </div>
  );
}
