'use client';
import * as React from 'react';
import { cn, Icon } from '../lib/utils';
import { Badge } from './badge';
import { Button } from './button';
import { StreamingText } from './streaming-text';

export interface SuggestionBlockProps {
  /** The suggested text. Pass a string while `streaming`. */
  children: React.ReactNode;
  /** One line on why: "Shorter, and cites your pricing FAQ". */
  reason?: string;
  /** The text being replaced, shown struck through. */
  original?: string;
  streaming?: boolean;
  decision?: 'accepted' | 'rejected' | null;
  acceptLabel?: string;
  onAccept?: () => void;
  onReject?: () => void;
  onEdit?: () => void;
}

export function SuggestionBlock({ children, reason, original, streaming, decision: initial = null, acceptLabel, onAccept, onReject, onEdit }: SuggestionBlockProps) {
  const [decision, setDecision] = React.useState(initial);
  const decide = (d: 'accepted' | 'rejected', cb?: () => void) => { setDecision(d); cb?.(); };
  return (
    <section
      aria-label="AI suggestion"
      className={cn(
        'flex max-w-[640px] flex-col gap-2',
        decision === 'accepted'
          ? 'border-l-2 border-agent py-0 pl-4'
          : cn('rounded-md border border-dashed px-4 py-3', decision === 'rejected' ? 'border-line' : 'border-agent bg-[color-mix(in_srgb,var(--color-agent-soft)_50%,transparent)]'),
      )}
    >
      <div className="flex flex-wrap items-center gap-2">
        <Badge tone="agent" mark="agent" outline={!decision}>{decision === 'accepted' ? 'AI-generated' : streaming ? 'AI is writing…' : 'AI suggestion'}</Badge>
        {reason && !decision ? <span className="text-[12px] leading-4 text-ink-muted">{reason}</span> : null}
      </div>
      {original != null && !decision ? (
        <p className="m-0 text-[14px] leading-[22px] text-ink-muted line-through decoration-line-strong"><span className="sr-only">Replaces: </span>{original}</p>
      ) : null}
      {decision === 'rejected' ? (
        <p role="status" className="m-0 flex items-center gap-2 text-[13px] leading-5 text-ink-muted">
          <Icon name="x" size={14} />Suggestion rejected. {original != null ? 'The original text stays.' : 'Nothing was added.'}
        </p>
      ) : (
        <div className="text-[15px] leading-6 [&_p]:mb-2 [&_p:last-child]:mb-0">
          {streaming ? <StreamingText text={String(children)} streaming /> : children}
        </div>
      )}
      {decision || streaming ? null : (
        <div className="flex flex-wrap gap-2">
          <Button size="sm" variant="primary" icon="check" onClick={() => decide('accepted', onAccept)}>{acceptLabel || 'Accept'}</Button>
          {onEdit ? <Button size="sm" onClick={onEdit}>Edit first</Button> : null}
          <Button size="sm" variant="danger" onClick={() => decide('rejected', onReject)}>Reject</Button>
        </div>
      )}
    </section>
  );
}
