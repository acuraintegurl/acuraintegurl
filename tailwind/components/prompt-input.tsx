'use client';
import * as React from 'react';
import { cn, focusRing, Icon, type IconName } from '../lib/utils';
import { IconButton } from './button';
import { chipClass, ModelPicker, type ModelOption } from './model-picker';
import { StopSquare } from './agent-run';

export interface PromptInputProps {
  placeholder?: string;
  defaultValue?: string;
  attachments?: { name: string; kind?: string }[];
  modes?: { label: string; icon?: IconName; active?: boolean }[];
  models?: ModelOption[];
  model?: string;
  /** Generating: send becomes stop. */
  busy?: boolean;
  onSubmit?: (text: string) => void;
  onStop?: () => void;
}

export function PromptInput({ placeholder, defaultValue = '', attachments = [], modes = [], models, model, busy, onSubmit, onStop }: PromptInputProps) {
  const [val, setVal] = React.useState(defaultValue);
  const [files, setFiles] = React.useState(attachments);
  const [on, setOn] = React.useState(modes.map((m) => !!m.active));
  const submit = () => {
    if (busy) { onStop?.(); return; }
    if (!val.trim()) return;
    onSubmit?.(val);
    setVal('');
  };
  return (
    <div className="flex max-w-[640px] flex-col gap-2 rounded-lg border border-line-strong bg-surface-raised p-2 focus-within:border-ink">
      {files.length ? (
        <div className="flex flex-wrap gap-2">
          {files.map((f, i) => (
            <span key={f.name + i} className="inline-flex items-center gap-2 rounded-sm bg-surface-sunken py-1 pl-2 pr-1 text-[13px] leading-5">
              <span className="font-mono text-[11px] uppercase text-ink-muted">{f.kind || 'file'}</span>
              {f.name}
              <IconButton aria-label={`Remove ${f.name}`} className="size-[22px] rounded-sm" onClick={() => setFiles(files.filter((_, j) => j !== i))}>
                <Icon name="x" size={12} />
              </IconButton>
            </span>
          ))}
        </div>
      ) : null}
      <textarea
        rows={2}
        value={val}
        placeholder={placeholder || 'Ask anything'}
        aria-label={placeholder || 'Message'}
        onChange={(e) => setVal(e.target.value)}
        onKeyDown={(e) => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); submit(); } }}
        className="min-h-12 resize-none bg-transparent px-2 py-1 text-[15px] leading-6 text-ink outline-0 placeholder:text-ink-subtle"
      />
      <div className="flex items-center gap-1">
        <IconButton aria-label="Add files or connectors"><Icon name="plus" /></IconButton>
        {modes.map((m, i) => (
          <button key={m.label} type="button" aria-pressed={on[i]} className={chipClass} onClick={() => setOn(on.map((x, j) => (j === i ? !x : x)))}>
            {m.icon ? <Icon name={m.icon} size={14} /> : null}
            {m.label}
          </button>
        ))}
        <span className="flex-1" />
        {models ? <ModelPicker models={models} value={model} /> : null}
        <IconButton aria-label="Dictate"><Icon name="mic" /></IconButton>
        <button
          type="button"
          aria-label={busy ? 'Stop generating' : 'Send'}
          disabled={!busy && !val.trim()}
          onClick={submit}
          className={cn('grid size-8 cursor-pointer place-items-center rounded-full bg-ink p-0 text-on-ink disabled:cursor-not-allowed disabled:bg-surface-sunken disabled:text-ink-subtle', focusRing)}
        >
          {busy ? <StopSquare /> : <Icon name="up" />}
        </button>
      </div>
    </div>
  );
}
