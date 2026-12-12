'use client';
import * as React from 'react';
import { cn, focusRing, Icon } from '../lib/utils';

export interface Source { n?: number; title: string; domain: string; snippet?: string }
export interface CitationProps { n: number; source: Source; /** Force the source card open. */ open?: boolean }

const marker = 'h-[18px] min-w-[18px] rounded-sm px-1 font-mono text-[11px] font-medium leading-4';

export function Citation({ n, source, open }: CitationProps) {
  const [align, setAlign] = React.useState<'start' | 'end'>('start');
  const ref = React.useRef<HTMLSpanElement>(null);
  // flip the card to the marker's right edge when it would run off-screen
  const place = () => {
    const el = ref.current;
    if (!el) return;
    const vw = document.documentElement.clientWidth || window.innerWidth;
    setAlign(el.getBoundingClientRect().left + 288 > vw ? 'end' : 'start');
  };
  React.useEffect(() => { if (open) place(); }, [open]);
  const s = source || ({} as Source);
  return (
    <span ref={ref} data-open={open ? 'true' : 'false'} data-align={align} onMouseEnter={place} onFocus={place} className="group/cite relative inline-block">
      <button
        type="button"
        aria-label={`Source ${n}: ${s.title || ''}`}
        className={cn(marker, 'mx-px cursor-pointer align-[2px]', focusRing, open ? 'bg-agent text-on-agent' : 'bg-agent-soft text-agent hover:bg-agent hover:text-on-agent')}
      >
        {n}
      </button>
      <span
        role="tooltip"
        className={cn(
          'absolute top-[calc(100%+6px)] z-5 w-[280px] max-w-[calc(100vw-16px)] rounded-md border border-line bg-surface-raised p-3 text-left shadow-pop',
          align === 'end' ? 'right-0' : 'left-0',
          open ? 'block' : 'hidden group-focus-within/cite:block group-hover/cite:block',
        )}
      >
        <span className="flex items-center gap-1 text-[12px] leading-4 text-ink-muted"><Icon name="globe" size={12} />{s.domain}</span>
        <span className="my-0.5 block text-[14px] font-semibold leading-5 text-ink">{s.title}</span>
        {s.snippet ? <span className="block text-[13px] leading-5 text-ink-muted">{s.snippet}</span> : null}
      </span>
    </span>
  );
}

export interface SourceListProps { sources: Source[] }

export function SourceList({ sources = [] }: SourceListProps) {
  return (
    <ol aria-label="Sources" className="m-0 grid list-none grid-cols-[repeat(auto-fill,minmax(180px,1fr))] gap-2 p-0">
      {sources.map((s, i) => (
        <li key={i} className="flex gap-2 rounded-md border border-line bg-surface-raised px-3 py-2">
          <span aria-hidden="true" className={cn(marker, 'mx-px inline-grid shrink-0 place-items-center bg-agent-soft text-agent')}>{s.n || i + 1}</span>
          <span className="min-w-0">
            <span className="block truncate text-[13px] font-semibold leading-5 text-ink">{s.title}</span>
            <span className="flex items-center gap-1 text-[12px] leading-4 text-ink-muted">{s.domain}</span>
          </span>
        </li>
      ))}
    </ol>
  );
}
