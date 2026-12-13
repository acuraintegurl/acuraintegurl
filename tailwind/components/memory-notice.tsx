'use client';
import * as React from 'react';
import { cn, Icon } from '../lib/utils';
import { Button } from './button';

export interface MemoryNoticeProps {
  /** The memory, quoted as the agent will use it. */
  memory: string;
  /** "Memory updated" instead of "Remembered". */
  updated?: boolean;
  agentName?: string;
  onForget?: () => void;
  /** Opens the full memory list. */
  onView?: () => void;
}

export function MemoryNotice({ memory, updated, agentName, onForget, onView }: MemoryNoticeProps) {
  const [forgotten, setForgotten] = React.useState(false);
  return (
    <div role="status" className={cn('inline-flex max-w-full items-center gap-2 rounded-md bg-surface-sunken py-1 pl-3 text-[13px] leading-5', forgotten ? 'pr-3 text-ink-muted' : 'pr-1 text-ink')}>
      <Icon name={forgotten ? 'x' : 'bookmark'} size={14} className={forgotten ? 'text-ink-muted' : 'text-agent'} />
      <span className="min-w-0 flex-1">
        {forgotten ? `Forgotten. ${agentName || 'The agent'} won’t use this again.` : <span><span className="text-ink-muted">{updated ? 'Memory updated: ' : 'Remembered: '}</span>{memory}</span>}
      </span>
      {!forgotten && onView ? <Button size="sm" variant="ghost" className="h-6!" onClick={onView}>Manage</Button> : null}
      {!forgotten ? <Button size="sm" variant="ghost" className="h-6!" onClick={() => { setForgotten(true); onForget?.(); }}>Forget</Button> : null}
    </div>
  );
}
