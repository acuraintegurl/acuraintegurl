import * as React from 'react';
import { cn } from '../lib/utils';

/** Shared card anatomy used by ApprovalCard and ChoicePrompt. Use these for your own agent cards. */
export const card = {
  root: 'max-w-[560px] overflow-hidden rounded-lg border border-line bg-surface-raised',
  body: 'flex flex-col gap-2 px-4 py-3',
  title: 'm-0 text-[16px] font-semibold leading-6',
  text: 'm-0 text-[14px] leading-[22px] text-ink-muted',
  foot: 'flex flex-wrap items-center gap-2 border-t border-line px-4 py-3',
};

export function AgentAvatar({ className }: { className?: string }) {
  return (
    <span aria-hidden="true" className={cn('grid size-[22px] shrink-0 place-items-center rounded-full bg-agent text-on-agent', className)}>
      <i className="size-2 rounded-full bg-current" />
    </span>
  );
}

export const whoClass = 'flex items-center gap-2 text-[13px] font-semibold leading-5';
