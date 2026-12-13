'use client';
import * as React from 'react';

/** Joins class names, skipping falsy values. Swap for your own `cn` (clsx + tailwind-merge) if you have one. */
export function cn(...parts: Array<string | false | null | undefined>): string {
  return parts.filter(Boolean).join(' ');
}

/** 74 → "1:14" */
export function formatElapsed(sec: number): string {
  const s = Math.max(0, Math.floor(sec || 0));
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
}

/** Seconds counter that starts at `from` and ticks every second while `live`. */
export function useElapsed(from = 0, live = false): number {
  const [sec, setSec] = React.useState(from);
  React.useEffect(() => setSec(from), [from]);
  React.useEffect(() => {
    if (!live) return;
    const id = setInterval(() => setSec((s) => s + 1), 1000);
    return () => clearInterval(id);
  }, [live]);
  return sec;
}

/** Shared focus ring: 2px `focus` outline, 2px offset. */
export const focusRing = 'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus';

const PATHS = {
  check: 'M5 12.5l4.5 4.5L19 7.5',
  x: 'M6 6l12 12M18 6L6 18',
  chevron: 'M9 6l6 6-6 6',
  down: 'M6 9l6 6 6-6',
  up: 'M12 19V5M5.5 11.5L12 5l6.5 6.5',
  plus: 'M12 5v14M5 12h14',
  clip: 'M20 11.5l-8.2 8.2a5 5 0 0 1-7.1-7.1l8.5-8.5a3.3 3.3 0 0 1 4.7 4.7l-8.5 8.5a1.7 1.7 0 0 1-2.4-2.4l7.8-7.8',
  mic: 'M12 15a3 3 0 0 0 3-3V6a3 3 0 0 0-6 0v6a3 3 0 0 0 3 3zM6 11a6 6 0 0 0 12 0M12 17v3',
  alert: 'M12 9v4M12 16.5v.01M10.3 4.2L2.8 17.5a2 2 0 0 0 1.7 3h15a2 2 0 0 0 1.7-3L13.7 4.2a2 2 0 0 0-3.4 0z',
  copy: 'M9 9h10v10H9zM5 15V5h10',
  retry: 'M20 11a8 8 0 1 0-2.3 5.7M20 5v6h-6',
  thumb: 'M7 11v9H4v-9zM7 11l4-7a2 2 0 0 1 3 2l-1 4h5a2 2 0 0 1 2 2.3l-1.2 6a2 2 0 0 1-2 1.7H7',
  arrow: 'M5 12h14M13 6l6 6-6 6',
  clock: 'M12 7v5l3 2M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18z',
  globe: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM3 12h18M12 3c2.5 2.5 3.5 5.5 3.5 9s-1 6.5-3.5 9c-2.5-2.5-3.5-5.5-3.5-9s1-6.5 3.5-9z',
  pause: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM10 9v6M14 9v6',
  undo: 'M4 11a8 8 0 1 1 2.3 5.7M4 5v6h6',
  bookmark: 'M7 4h10v16l-5-4-5 4z',
  shield: 'M12 3l7 3v5c0 4.5-3 8.5-7 10-4-1.5-7-5.5-7-10V6z',
} as const;
export type IconName = keyof typeof PATHS;

export function Icon({ name, size = 16, className }: { name: IconName; size?: number; className?: string }) {
  return (
    <svg className={cn('block shrink-0', className)} viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth={1.75} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={PATHS[name]} />
    </svg>
  );
}

export function Spinner({ className }: { className?: string }) {
  return <span aria-hidden="true" className={cn('box-border size-3.5 shrink-0 rounded-full border-2 border-agent-soft border-t-agent motion-safe:animate-td-spin', className)} />;
}

export function Dots() {
  return (
    <span aria-hidden="true" className="inline-flex gap-[3px]">
      {[0, 150, 300].map((d) => (
        <i key={d} className="size-[5px] rounded-full bg-agent opacity-70 motion-safe:animate-td-pulse" style={{ animationDelay: `${d}ms` }} />
      ))}
    </span>
  );
}

/** Shared class recipes, so components read the same as the td- CSS they mirror. */
export const num = 'font-mono text-mono-small text-ink-muted tabular-nums';
export const srOnly = 'sr-only';
