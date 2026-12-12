'use client';
import * as React from 'react';
import { cn, focusRing, Icon } from '../lib/utils';
import { Badge } from './badge';

export interface ModelOption { id: string; name: string; description?: string; badge?: string }
export interface ModelPickerProps { models: ModelOption[]; value?: string; defaultOpen?: boolean; onChange?: (id: string) => void }

/** 28px outlined chip. aria-pressed="true" shows the agent-soft "on" state. */
export const chipClass = cn(
  'inline-flex h-7 cursor-pointer items-center gap-1 rounded-sm border border-line px-2 text-[13px] leading-5 text-ink-muted hover:border-line-strong hover:text-ink aria-pressed:border-transparent aria-pressed:bg-agent-soft aria-pressed:text-agent',
  focusRing,
);

export function ModelPicker({ models = [], value, defaultOpen, onChange }: ModelPickerProps) {
  const [open, setOpen] = React.useState(!!defaultOpen);
  const [val, setVal] = React.useState(value || models[0]?.id);
  const cur = models.find((m) => m.id === val);
  return (
    <div className="relative inline-block">
      <button type="button" aria-haspopup="listbox" aria-expanded={open} onClick={() => setOpen(!open)} className={chipClass}>
        {cur?.name || 'Model'}
        <Icon name="down" size={14} />
      </button>
      {open ? (
        <ul role="listbox" aria-label="Model" className="absolute left-0 top-[calc(100%+6px)] z-5 m-0 w-[300px] list-none rounded-md border border-line bg-surface-raised p-1 shadow-pop">
          {models.map((m) => {
            const sel = m.id === val;
            return (
              <li key={m.id}>
                <button
                  type="button"
                  role="option"
                  aria-selected={sel}
                  onClick={() => { setVal(m.id); setOpen(false); onChange?.(m.id); }}
                  className={cn('grid w-full cursor-pointer grid-cols-[1fr_16px] gap-x-2 rounded-sm px-3 py-2 text-left text-ink hover:bg-surface-sunken aria-selected:bg-surface-sunken', focusRing)}
                >
                  <span className="flex items-center gap-2 text-[14px] font-medium leading-5">{m.name}{m.badge ? <Badge tone="agent">{m.badge}</Badge> : null}</span>
                  {sel ? <Icon name="check" className="col-start-2 row-start-1 self-center text-ink" /> : null}
                  {m.description ? <span className="col-start-1 text-[13px] leading-[18px] text-ink-muted">{m.description}</span> : null}
                </button>
              </li>
            );
          })}
        </ul>
      ) : null}
    </div>
  );
}
