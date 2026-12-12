'use client';
import * as React from 'react';
import { Icon } from '../lib/utils';
import { Badge, type Tone } from './badge';
import { Button } from './button';
import { card } from './card';

export interface ApprovalCardProps {
  /** The action as a question, with real numbers. */
  title: string;
  description?: string;
  risk?: 'low' | 'medium' | 'high';
  action?: { tool: string; target: string; preview?: string };
  approveLabel?: string;
  rememberLabel?: string;
  decision?: 'approved' | 'denied' | 'edit' | null;
  onApprove?: (o: { remember: boolean }) => void;
  onDeny?: (o: { remember: boolean }) => void;
  onEdit?: (o: { remember: boolean }) => void;
}

const RISK: Record<string, [Tone, string]> = { low: ['neutral', 'Low impact'], medium: ['attention', 'Changes data'], high: ['danger', 'Irreversible'] };

export function ApprovalCard({ title, description, risk = 'low', action, approveLabel, rememberLabel, decision: initial = null, onApprove, onDeny, onEdit }: ApprovalCardProps) {
  const [decision, setDecision] = React.useState(initial);
  const [remember, setRemember] = React.useState(false);
  const [tone, riskLabel] = RISK[risk];
  const decide = (d: NonNullable<ApprovalCardProps['decision']>, cb?: (o: { remember: boolean }) => void) => { setDecision(d); cb?.({ remember }); };
  return (
    <section aria-label="Approval request" className={card.root}>
      <div className="flex items-center gap-2 bg-attention-soft px-4 py-2 text-[13px] font-semibold leading-5 text-attention">
        <Icon name="pause" />
        <span className="flex-1">{decision ? 'Approval request' : 'Needs your approval'}</span>
        <Badge tone={tone}>{riskLabel}</Badge>
      </div>
      <div className={card.body}>
        <h3 className={card.title}>{title}</h3>
        {description ? <p className={card.text}>{description}</p> : null}
        {action?.tool ? (
          <pre className="m-0 whitespace-pre-wrap break-words rounded-sm bg-surface-sunken px-3 py-2 font-mono text-[12px] leading-[18px] text-ink">
            <span className="text-ink-muted">{action.tool} → </span>
            {action.target}
            {action.preview ? `\n\n${action.preview}` : ''}
          </pre>
        ) : null}
      </div>
      {decision ? (
        <div role="status" className="flex items-center gap-2 border-t border-line px-4 py-3 text-[14px] text-ink-muted">
          <Icon name={decision === 'denied' ? 'x' : 'check'} />
          {decision === 'approved' ? `You approved this${remember ? ' and future requests like it' : ''}` : decision === 'denied' ? 'You denied this. The agent will not run it.' : 'Sent back to edit'}
        </div>
      ) : (
        <div className={card.foot}>
          <label className="inline-flex cursor-pointer items-center gap-2 text-[13px] leading-5 text-ink-muted">
            <input type="checkbox" checked={remember} onChange={(e) => setRemember(e.target.checked)} className="m-0 size-4 accent-ink" />
            {rememberLabel || 'Always allow in this chat'}
          </label>
          <span className="flex-1" />
          <Button size="sm" variant="danger" onClick={() => decide('denied', onDeny)}>Deny</Button>
          {onEdit !== undefined ? <Button size="sm" onClick={() => decide('edit', onEdit)}>Edit</Button> : null}
          <Button size="sm" variant="primary" onClick={() => decide('approved', onApprove)}>{approveLabel || 'Approve'}</Button>
        </div>
      )}
    </section>
  );
}
