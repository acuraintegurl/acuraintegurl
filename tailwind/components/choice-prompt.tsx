'use client';
import * as React from 'react';
import { cn } from '../lib/utils';
import { Badge } from './badge';
import { Button } from './button';
import { AgentAvatar, card, whoClass } from './card';

export interface ChoiceOption { label: string; description?: string; recommended?: boolean }
export interface ChoicePromptProps {
  agentName?: string;
  question: string;
  options: ChoiceOption[];
  onSubmit?: (option: ChoiceOption) => void;
  onSkip?: () => void;
}

export function ChoicePrompt({ agentName, question, options = [], onSubmit, onSkip }: ChoicePromptProps) {
  const name = `td-choice-${React.useId().replace(/:/g, '')}`;
  const [val, setVal] = React.useState<number | null>(null);
  const [sent, setSent] = React.useState(false);
  return (
    <section className={card.root}>
      <div className={card.body}>
        <div className={whoClass}>
          <AgentAvatar />
          {agentName || 'Agent'}
          <span className="font-normal text-ink-muted">is asking</span>
        </div>
        <h3 id={`${name}-q`} className={card.title}>{question}</h3>
        {sent && val !== null ? (
          <p role="status" className={card.text}>You chose: {options[val].label}</p>
        ) : (
          <fieldset aria-labelledby={`${name}-q`} className="m-0 flex flex-col gap-2 border-0 p-0">
            {options.map((o, i) => (
              <label
                key={i}
                className={cn('grid cursor-pointer grid-cols-[18px_1fr] gap-x-3 gap-y-0.5 rounded-md border border-line-strong bg-surface-raised p-3 has-checked:border-ink has-checked:shadow-[inset_0_0_0_1px_var(--color-ink)] has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-focus')}
              >
                <input type="radio" name={name} checked={val === i} onChange={() => setVal(i)} className="m-0 mt-[3px] size-4 accent-ink outline-none" />
                <span className="flex flex-wrap items-center gap-2 text-[14px] font-medium leading-[22px]">
                  {o.label}
                  {o.recommended ? <Badge tone="agent" mark="agent">Recommended</Badge> : null}
                </span>
                {o.description ? <span className="col-start-2 text-[13px] leading-5 text-ink-muted">{o.description}</span> : null}
              </label>
            ))}
          </fieldset>
        )}
      </div>
      {sent ? null : (
        <div className={card.foot}>
          <Button size="sm" variant="ghost" onClick={onSkip}>Let the agent decide</Button>
          <span className="flex-1" />
          <Button size="sm" variant="primary" disabled={val === null} onClick={() => { if (val === null) return; setSent(true); onSubmit?.(options[val]); }}>Continue</Button>
        </div>
      )}
    </section>
  );
}
