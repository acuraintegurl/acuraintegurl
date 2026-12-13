'use client';
/**
 * Tandem × Vercel AI SDK (v5, v6 and v7 `UIMessage` format).
 *
 * Renders `useChat()` messages with Tandem components: text (streaming caret), reasoning, sources,
 * tool calls in every state (including human approval), files, errors and multi-step agent runs.
 * No dependency on the `ai` package: the types below describe the message shape structurally,
 * so real `UIMessage` objects fit them as they are.
 *
 *   const { messages, status, error, sendMessage, stop, regenerate, addToolApprovalResponse } = useChat();
 *   <AIThread messages={messages} status={status} error={error}
 *     onApprovalResponse={addToolApprovalResponse} onRetry={() => regenerate()} tools={TOOLS} />
 *   <PromptInput busy={status === 'submitted' || status === 'streaming'} onSubmit={(text) => sendMessage({ text })} onStop={stop} />
 */
import * as React from 'react';
import { cn, Icon } from '../lib/utils';
import { AgentRun, type AgentStep } from '../components/agent-run';
import { AIError } from '../components/ai-error';
import { ApprovalCard, type ApprovalCardProps } from '../components/approval-card';
import { Message } from '../components/message';
import { SourceList, type Source } from '../components/citation';
import { StreamingText } from '../components/streaming-text';
import { ThinkingIndicator } from '../components/thinking-indicator';
import { ToolCall, type ToolCallProps } from '../components/tool-call';

/* ---------- message shape (structural; matches AI SDK UIMessage) ---------- */

export type ChatStatus = 'submitted' | 'streaming' | 'ready' | 'error';
export interface AIPart { type: string; [key: string]: any }
export interface AIMessageLike { id: string; role: 'system' | 'user' | 'assistant'; parts: AIPart[] }
export type ApprovalResponse = (r: { id: string; approved: boolean; reason?: string }) => unknown;

/** How one tool should read to a person. Everything is optional; unknown tools get sensible defaults. */
export interface ToolPresentation {
  /** Plain-words step label for agent runs: "Search the web". */
  label?: string;
  /** The single most meaningful argument, shown in the tool row: input => `"${input.query}"`. */
  args?: (input: any) => string | undefined;
  /** Summarise the output for the expanded row. Default: pretty JSON, first 20 lines. */
  output?: (output: any) => string;
  /** Approval card copy. Phrase the title as a question with real numbers. */
  approval?: (input: any) => Partial<Pick<ApprovalCardProps, 'title' | 'description' | 'risk' | 'approveLabel'>> & { target?: string; preview?: string };
}
export type ToolPresentations = Record<string, ToolPresentation>;

export const isToolPart = (p: AIPart) => p.type === 'dynamic-tool' || p.type.startsWith('tool-');
export const toolName = (p: AIPart): string => (p.type === 'dynamic-tool' ? String(p.toolName) : p.type.slice(5));

function brief(value: unknown, max = 60): string | undefined {
  if (value == null) return undefined;
  if (typeof value === 'string') return value.length > max ? `${value.slice(0, max - 1)}…` : value;
  if (typeof value === 'object') {
    const first = Object.values(value as Record<string, unknown>).find((v) => typeof v === 'string' || typeof v === 'number');
    if (first !== undefined) return brief(typeof first === 'string' ? `"${first}"` : String(first), max);
  }
  return brief(JSON.stringify(value), max);
}
function pretty(value: unknown): string {
  const s = typeof value === 'string' ? value : JSON.stringify(value, null, 2);
  const lines = (s ?? '').split('\n');
  return lines.length > 20 ? `${lines.slice(0, 20).join('\n')}\n… ${lines.length - 20} more lines` : s ?? '';
}

/** Maps one tool part to ToolCall props. Exported so you can use it in your own layouts. */
export function toToolCall(p: AIPart, tools: ToolPresentations = {}): ToolCallProps {
  const name = toolName(p);
  const t = tools[name] || {};
  const args = t.args ? t.args(p.input) : brief(p.input);
  switch (p.state) {
    case 'output-available':
      return { name, args, status: p.preliminary ? 'running' : 'done', output: t.output ? t.output(p.output) : pretty(p.output) };
    case 'output-error':
      return { name, args, status: 'error', output: String(p.errorText || 'The tool failed.') };
    case 'output-denied':
      return { name, args, status: 'error', output: `You denied this, so it did not run.${p.approval?.reason ? ` Reason: ${p.approval.reason}` : ''}` };
    case 'approval-responded':
      return { name, args, status: p.approval?.approved ? 'running' : 'error', output: p.approval?.approved ? undefined : 'You denied this, so it will not run.' };
    default: // input-streaming, input-available, approval-requested
      return { name, args, status: 'running' };
  }
}

/** A tool part waiting for a person: renders as an ApprovalCard wired to `addToolApprovalResponse`. */
export function AIToolApproval({ part, tools = {}, onApprovalResponse }: { part: AIPart; tools?: ToolPresentations; onApprovalResponse?: ApprovalResponse }) {
  const name = toolName(part);
  const a = tools[name]?.approval?.(part.input) || {};
  const id: string = part.approval?.id;
  return (
    <ApprovalCard
      title={a.title || `Allow the agent to run ${name}?`}
      description={a.description || part.approval?.requestReason}
      risk={a.risk || 'medium'}
      approveLabel={a.approveLabel}
      action={{ tool: name, target: a.target || brief(part.input, 120) || '', preview: a.preview }}
      onApprove={() => onApprovalResponse?.({ id, approved: true })}
      onDeny={() => onApprovalResponse?.({ id, approved: false })}
    />
  );
}

function Reasoning({ text, streaming }: { text: string; streaming: boolean }) {
  const [open, setOpen] = React.useState(false);
  if (streaming) {
    const last = text.trim().split('\n').filter(Boolean).pop() || '';
    return <ThinkingIndicator level="narrated" label="Thinking" step={brief(last.replace(/^[#*\-\s]+/, ''), 80)} live />;
  }
  return (
    <div className="flex flex-col gap-1">
      <button type="button" aria-expanded={open} onClick={() => setOpen(!open)} className="flex w-fit cursor-pointer items-center gap-1 text-[13px] leading-5 text-ink-muted hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus">
        <Icon name={open ? 'down' : 'chevron'} size={14} />
        {open ? 'Hide reasoning' : 'Show reasoning'}
      </button>
      {open ? <p className="m-0 whitespace-pre-wrap border-l-2 border-line pl-3 text-[13px] leading-5 text-ink-muted">{text}</p> : null}
    </div>
  );
}

/** Collects `source-url` and `source-document` parts into Tandem sources, numbered in order. */
export function toSources(message: AIMessageLike): Source[] {
  return message.parts
    .filter((p) => p.type === 'source-url' || p.type === 'source-document')
    .map((p, i) => {
      let domain = String(p.filename || p.mediaType || 'document');
      if (p.type === 'source-url') { try { domain = new URL(p.url).hostname.replace(/^www\./, ''); } catch { domain = String(p.url); } }
      return { n: i + 1, title: String(p.title || p.url || p.filename || `Source ${i + 1}`), domain };
    });
}

/**
 * Turns a multi-step agent message into AgentRun steps: one step per `step-start` segment that
 * used tools, labelled from `tools[name].label`. Use it for long agent runs instead of a flat tool list.
 */
export function toAgentSteps(message: AIMessageLike, tools: ToolPresentations = {}, live = false): AgentStep[] {
  const segments: AIPart[][] = [[]];
  message.parts.forEach((p) => { if (p.type === 'step-start') segments.push([]); else segments[segments.length - 1].push(p); });
  const steps = segments.map((seg) => seg.filter(isToolPart)).filter((seg) => seg.length > 0);
  return steps.map((seg, i) => {
    const calls = seg.map((p) => toToolCall(p, tools));
    const waiting = seg.some((p) => p.state === 'approval-requested');
    // A failed tool the agent recovered from (later steps ran) stays visible on its row but does not fail the run.
    const isLast = i === steps.length - 1;
    // A denial is the person's decision, not a failure: the step reads as done, with the reason as its detail.
    const denied = seg.some((p) => p.state === 'output-denied' || (p.state === 'approval-responded' && p.approval?.approved === false));
    const failed = !denied && calls.some((c) => c.status === 'error') && isLast && !live && !waiting;
    const running = calls.some((c) => c.status === 'running');
    const first = tools[toolName(seg[0])]?.label;
    return {
      label: first || calls.map((c) => c.name).join(', '),
      status: waiting ? 'waiting' : failed ? 'error' : running || (live && isLast) ? 'active' : 'done',
      detail: waiting ? 'Waiting for your approval' : denied ? 'You denied this, so it did not run' : undefined,
      tools: calls,
    };
  });
}

export interface AIMessageProps {
  message: AIMessageLike;
  /** True while this message is the one being streamed. */
  streaming?: boolean;
  tools?: ToolPresentations;
  onApprovalResponse?: ApprovalResponse;
  /** Show tool activity as an AgentRun (with this title) instead of inline tool rows. */
  runTitle?: string;
  author?: string;
  footer?: React.ReactNode;
  /** Render your own `data-*` parts. */
  renderData?: (part: AIPart) => React.ReactNode;
}

/** One AI SDK message, rendered with Tandem. */
export function AIMessage({ message, streaming = false, tools = {}, onApprovalResponse, runTitle, author, footer, renderData }: AIMessageProps) {
  if (message.role === 'system') return null;
  const user = message.role === 'user';
  const parts = message.parts;
  const lastText = parts.map((p) => p.type).lastIndexOf('text');
  const sources = toSources(message);
  const approvals = parts.filter((p) => isToolPart(p) && p.state === 'approval-requested');
  const body: React.ReactNode[] = [];

  const firstTool = runTitle ? parts.findIndex(isToolPart) : -1;
  parts.forEach((p, i) => {
    if (i === firstTool) {
      body.push(<div key="run" className="[&>section]:max-w-none"><AgentRun title={runTitle!} steps={toAgentSteps(message, tools, streaming)} live={streaming} defaultOpen={streaming || approvals.length > 0} /></div>);
    }
    if (p.type === 'text') {
      if (!p.text && !(streaming && i === lastText)) return;
      const live = p.state === 'streaming' || (streaming && i === lastText && p.state !== 'done');
      body.push(live ? <StreamingText key={i} text={p.text} streaming /> : <p key={i} className="m-0 whitespace-pre-wrap">{p.text}</p>);
    } else if (p.type === 'reasoning') {
      if (p.text) body.push(<Reasoning key={i} text={p.text} streaming={p.state === 'streaming'} />);
    } else if (isToolPart(p)) {
      if (p.state === 'approval-requested') body.push(<div key={i} className="[&>section]:max-w-none"><AIToolApproval part={p} tools={tools} onApprovalResponse={onApprovalResponse} /></div>);
      else if (!runTitle) body.push(<ToolCall key={p.toolCallId || i} {...toToolCall(p, tools)} />);
    } else if (p.type === 'file') {
      body.push(
        <span key={i} className="inline-flex w-fit items-center gap-2 rounded-sm bg-surface-sunken px-2 py-1 text-[13px] leading-5">
          <span className="font-mono text-[11px] uppercase text-ink-muted">{String(p.mediaType || 'file').split('/').pop()}</span>
          {String(p.filename || 'Attachment')}
        </span>,
      );
    } else if (p.type.startsWith('data-') && renderData) {
      body.push(<React.Fragment key={i}>{renderData(p)}</React.Fragment>);
    }
  });
  if (sources.length && !streaming) body.push(<SourceList key="sources" sources={sources} />);

  return (
    <Message role={user ? 'user' : 'assistant'} author={author} provenance={user ? undefined : 'generated'} footer={footer}>
      <div className="flex flex-col gap-3">{body}</div>
    </Message>
  );
}

export interface AIThreadProps {
  messages: AIMessageLike[];
  status: ChatStatus;
  error?: Error | null;
  tools?: ToolPresentations;
  onApprovalResponse?: ApprovalResponse;
  /** Shown on the error card. Usually `() => regenerate()`. */
  onRetry?: () => void;
  /** Per-message footer, e.g. a FeedbackBar on finished assistant messages. */
  footer?: (message: AIMessageLike, done: boolean) => React.ReactNode;
  runTitle?: (message: AIMessageLike) => string | undefined;
  author?: string;
  renderData?: (part: AIPart) => React.ReactNode;
  className?: string;
}

/** A whole `useChat()` conversation: messages, the waiting state, and recoverable errors. */
export function AIThread({ messages, status, error, tools, onApprovalResponse, onRetry, footer, runTitle, author, renderData, className }: AIThreadProps) {
  const last = messages[messages.length - 1];
  const lastIsAssistant = last?.role === 'assistant';
  return (
    <div className={cn('flex flex-col gap-6', className)}>
      {messages.map((m) => {
        const streaming = status === 'streaming' && m === last && lastIsAssistant;
        return (
          <AIMessage
            key={m.id}
            message={m}
            streaming={streaming}
            tools={tools}
            onApprovalResponse={onApprovalResponse}
            runTitle={runTitle?.(m)}
            author={author}
            renderData={renderData}
            footer={m.role === 'assistant' && footer ? footer(m, !streaming) : undefined}
          />
        );
      })}
      {status === 'submitted' ? <ThinkingIndicator level="quiet" /> : null}
      {status === 'error' && error ? (
        <div className="[&>section]:max-w-none">
          <AIError
            title="The response stopped before it finished"
            reason={error.message || 'Something went wrong on the way back from the model.'}
            completed={lastIsAssistant ? last.parts.filter((p) => isToolPart(p) && p.state === 'output-available').map((p) => tools?.[toolName(p)]?.label || toolName(p)) : []}
            primaryLabel={onRetry ? 'Try again' : undefined}
            onPrimary={onRetry}
          />
        </div>
      ) : null}
    </div>
  );
}

