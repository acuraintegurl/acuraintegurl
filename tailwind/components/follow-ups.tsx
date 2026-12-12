import * as React from 'react';
import { cn, focusRing, Icon } from '../lib/utils';

export interface FollowUpsProps { items: string[]; label?: string; onPick?: (text: string) => void }

export function FollowUps({ items = [], label = 'Suggested next', onPick }: FollowUpsProps) {
  return (
    <nav aria-label={label} className="flex max-w-[560px] flex-col">
      <span className="pb-1 text-[12px] font-medium leading-4 text-ink-muted">{label}</span>
      {items.map((t) => (
        <button key={t} type="button" onClick={() => onPick?.(t)} className={cn('flex cursor-pointer items-center gap-2 border-t border-line py-2 text-left text-[14px] leading-5 text-ink hover:text-agent', focusRing)}>
          <Icon name="arrow" size={14} className="text-ink-muted" />
          {t}
        </button>
      ))}
    </nav>
  );
}
