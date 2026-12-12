'use client';
import * as React from 'react';
import { Icon } from '../lib/utils';
import { IconButton } from './button';
import { chipClass } from './model-picker';

export interface FeedbackBarProps {
  rating?: 'up' | 'down' | null;
  reasons?: string[];
  onRate?: (r: 'up' | 'down' | null) => void;
  onReason?: (r: string) => void;
  onCopy?: () => void;
  onRetry?: () => void;
}

const DEFAULT_REASONS = ['Not accurate', 'Missed the point', 'Too long', 'Unsafe or wrong tone'];
const thanks = 'flex items-center gap-1 text-[13px] leading-5 text-ink-muted';

export function FeedbackBar({ rating: initial = null, reasons = DEFAULT_REASONS, onRate, onReason, onCopy, onRetry }: FeedbackBarProps) {
  const [rating, setRating] = React.useState(initial);
  const [reason, setReason] = React.useState<string | null>(null);
  const rate = (r: 'up' | 'down') => { const n = rating === r ? null : r; setRating(n); setReason(null); onRate?.(n); };
  return (
    <div className="flex flex-col gap-2">
      <div className="flex flex-wrap items-center gap-0.5">
        <IconButton aria-label="Copy response" onClick={onCopy}><Icon name="copy" /></IconButton>
        <IconButton aria-label="Regenerate" onClick={onRetry}><Icon name="retry" /></IconButton>
        <IconButton aria-label="Good response" aria-pressed={rating === 'up'} onClick={() => rate('up')}><Icon name="thumb" /></IconButton>
        <IconButton aria-label="Bad response" aria-pressed={rating === 'down'} onClick={() => rate('down')}><Icon name="thumb" className="rotate-180" /></IconButton>
      </div>
      {rating === 'down' && !reason ? (
        <div role="group" aria-label="What went wrong?" className="flex flex-wrap items-center gap-2">
          <span className={thanks}>What went wrong?</span>
          {reasons.map((r) => <button key={r} type="button" className={chipClass} onClick={() => { setReason(r); onReason?.(r); }}>{r}</button>)}
        </div>
      ) : null}
      {rating === 'up' || reason ? <span role="status" className={thanks}><Icon name="check" size={14} />Thanks. This helps tune future answers.</span> : null}
    </div>
  );
}
