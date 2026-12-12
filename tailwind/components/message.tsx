import * as React from 'react';
import { cn, num } from '../lib/utils';
import { ProvenanceBadge, type ProvenanceKind } from './badge';
import { AgentAvatar, whoClass } from './card';

export interface MessageProps {
  role: 'user' | 'assistant';
  author?: string;
  time?: string;
  provenance?: ProvenanceKind;
  footer?: React.ReactNode;
  children?: React.ReactNode;
}

export function Message({ role, author, time, provenance, footer, children }: MessageProps) {
  const user = role === 'user';
  return (
    <article className={cn('flex max-w-[640px] flex-col gap-2', user && 'ml-auto items-end')}>
      {user ? null : (
        <div className={whoClass}>
          <AgentAvatar />
          {author || 'Assistant'}
          {time ? <span className={cn(num, 'font-normal')}>{time}</span> : null}
          {provenance ? <ProvenanceBadge kind={provenance} /> : null}
        </div>
      )}
      <div className={cn('text-[15px] leading-6 [&_p]:mb-2 [&_p:last-child]:mb-0', user && 'max-w-[80%] rounded-md bg-surface-sunken px-4 py-2')}>{children}</div>
      {footer ? <div className="flex flex-wrap items-center gap-2">{footer}</div> : null}
    </article>
  );
}

/** "Agents can make mistakes" line for message footers. */
export function Disclaimer({ children }: { children: React.ReactNode }) {
  return <span className="text-[12px] leading-4 text-ink-muted">{children}</span>;
}
