'use client';
import * as React from 'react';
import { cn, Icon, num } from '../lib/utils';
import { Button } from './button';

export interface ActionReceiptProps {
  /** The result, with real numbers: "Moved 38 CRM accounts from Priya to Jonas". */
  title: string;
  agent?: string;
  time?: string;
  /** Seconds the Undo stays available. Default 10. */
  undoSeconds?: number;
  /** Omit for actions that can't be reversed. */
  onUndo?: () => void;
  undoneTitle?: string;
  onView?: () => void;
  viewLabel?: string;
}

export function ActionReceipt({ title, agent, time, undoSeconds = 10, onUndo, undoneTitle, onView, viewLabel }: ActionReceiptProps) {
  const [left, setLeft] = React.useState(undoSeconds);
  const [undone, setUndone] = React.useState(false);
  React.useEffect(() => {
    if (undone || left <= 0 || !onUndo) return;
    const id = setInterval(() => setLeft((s) => s - 1), 1000);
    return () => clearInterval(id);
  }, [undone, left > 0]);
  const canUndo = !!onUndo && !undone && left > 0;
  return (
    <div role="status" className="relative flex max-w-[560px] items-center gap-3 overflow-hidden rounded-lg border border-line bg-surface-raised px-4 py-3">
      <span aria-hidden="true" className={cn('grid size-6 shrink-0 place-items-center rounded-full', undone ? 'bg-surface-sunken text-ink-muted' : 'bg-agent-soft text-agent')}>
        <Icon name={undone ? 'undo' : 'check'} size={14} />
      </span>
      <div className="min-w-0 flex-1">
        <p className="m-0 text-[14px] font-medium leading-5">{undone ? undoneTitle || 'Undone' : title}</p>
        <p className="m-0 text-[12px] leading-4 text-ink-muted">
          {[agent, time].filter(Boolean).join(' · ')}
          {onUndo && !undone && left <= 0 ? ' · Can no longer be undone' : ''}
        </p>
      </div>
      {onView && !undone ? <Button size="sm" variant="ghost" onClick={onView}>{viewLabel || 'View'}</Button> : null}
      {canUndo ? (
        <Button size="sm" icon="undo" onClick={() => { setUndone(true); onUndo!(); }}>
          Undo<span className={cn(num, 'ml-0.5')} aria-label={`${left} seconds left`}>{left}s</span>
        </Button>
      ) : null}
      {canUndo ? (
        <span aria-hidden="true" className="absolute inset-x-0 bottom-0 h-0.5">
          <i className="block h-full bg-agent transition-[width] duration-1000 ease-linear motion-reduce:transition-none" style={{ width: `${(100 * left) / undoSeconds}%` }} />
        </span>
      ) : null}
    </div>
  );
}
