'use client';
import * as React from 'react';
import { cn, focusRing, Icon, num, Spinner } from '../lib/utils';

export interface ToolCallProps {
  name: string;
  /** The single most meaningful argument. */
  args?: string;
  status?: 'running' | 'done' | 'error';
  duration?: string;
  /** Raw output; makes the row expandable. */
  output?: string;
  defaultOpen?: boolean;
}

export function ToolCall({ name, args, status = 'done', duration, output, defaultOpen }: ToolCallProps) {
  const [open, setOpen] = React.useState(!!defaultOpen);
  const canOpen = !!output;
  const ico = status === 'running' ? <Spinner /> : status === 'error' ? <Icon name="x" className="text-danger" /> : <Icon name="check" className="text-ink-muted" />;
  return (
    <div data-open={open ? 'true' : 'false'} className="rounded-sm bg-surface-sunken">
      <button
        type="button"
        aria-expanded={canOpen ? open : undefined}
        disabled={!canOpen}
        onClick={() => canOpen && setOpen(!open)}
        className={cn('flex w-full cursor-pointer items-center gap-2 rounded-sm px-2 py-1.5 text-left text-ink', focusRing)}
      >
        <Icon name="chevron" size={14} className={cn('text-ink-muted transition-transform duration-150 ease-[ease] motion-reduce:transition-none', open && 'rotate-90')} />
        {ico}
        <span className="min-w-0 flex-1 truncate font-mono text-mono">
          <span className="text-agent">{name}</span>
          {args != null ? `(${args})` : null}
        </span>
        {duration ? <span className={num}>{duration}</span> : null}
      </button>
      {open && canOpen ? (
        <pre className="m-0 whitespace-pre-wrap break-words py-2 pb-3 pl-[30px] pr-3 font-mono text-[12px] leading-[18px] text-ink-muted">{output}</pre>
      ) : null}
    </div>
  );
}
