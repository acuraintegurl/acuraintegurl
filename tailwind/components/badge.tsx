import * as React from 'react';
import { cn } from '../lib/utils';

export type Tone = 'neutral' | 'agent' | 'human' | 'attention' | 'danger';
const TONES: Record<Tone, [bg: string, fg: string]> = {
  neutral: ['bg-surface-sunken', 'text-ink-muted'],
  agent: ['bg-agent-soft', 'text-agent'],
  human: ['bg-human-soft', 'text-human'],
  attention: ['bg-attention-soft', 'text-attention'],
  danger: ['bg-danger-soft', 'text-danger'],
};

export interface BadgeProps { tone?: Tone; mark?: 'agent' | 'human'; outline?: boolean; className?: string; children?: React.ReactNode }

/** Provenance marks differ in SHAPE as well as hue: agent = circle, human = diamond. */
export function Mark({ kind }: { kind: 'agent' | 'human' }) {
  return kind === 'agent'
    ? <span aria-hidden="true" className="size-[7px] shrink-0 rounded-full bg-current" />
    : <span aria-hidden="true" className="mx-px size-1.5 shrink-0 rotate-45 bg-current" />;
}

export function Badge({ tone = 'neutral', mark, outline, className, children }: BadgeProps) {
  const [bg, fg] = TONES[tone];
  return (
    <span className={cn('inline-flex items-center gap-1 whitespace-nowrap rounded-sm px-2 py-0.5 text-label font-medium tracking-[.01em]', fg, outline ? 'bg-transparent shadow-[inset_0_0_0_1px_currentColor]' : bg, className)}>
      {mark ? <Mark kind={mark} /> : null}
      {children}
    </span>
  );
}

const PROV = {
  generated: { tone: 'agent', mark: 'agent', label: 'AI-generated' },
  suggested: { tone: 'agent', mark: 'agent', label: 'AI-suggested', outline: true },
  edited: { tone: 'human', mark: 'human', label: 'Edited by you' },
  human: { tone: 'human', mark: 'human', label: 'Written by you', outline: true },
} as const;
export type ProvenanceKind = keyof typeof PROV;
export interface ProvenanceBadgeProps { kind?: ProvenanceKind; label?: string }

export function ProvenanceBadge({ kind = 'generated', label }: ProvenanceBadgeProps) {
  const p = PROV[kind];
  return <Badge tone={p.tone} mark={p.mark} outline={'outline' in p ? p.outline : false}>{label || p.label}</Badge>;
}
