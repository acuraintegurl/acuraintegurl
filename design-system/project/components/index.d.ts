import type * as React from 'react';

type Tone = 'neutral' | 'agent' | 'human' | 'attention' | 'danger';
type IconName = 'check' | 'x' | 'chevron' | 'down' | 'up' | 'plus' | 'clip' | 'mic' | 'alert' | 'copy' | 'retry' | 'thumb' | 'arrow' | 'clock' | 'globe' | 'pause' | 'undo' | 'bookmark' | 'shield';

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  /** primary = ink fill, once per view. Default quiet. */
  variant?: 'primary' | 'quiet' | 'ghost';
  size?: 'md' | 'sm';
  icon?: IconName;
}
export declare function Button(props: ButtonProps): React.ReactElement;

export interface BadgeProps { tone?: Tone; mark?: 'agent' | 'human'; outline?: boolean; children?: React.ReactNode }
export declare function Badge(props: BadgeProps): React.ReactElement;

export interface ProvenanceBadgeProps { kind?: 'generated' | 'suggested' | 'edited' | 'human'; label?: string }
export declare function ProvenanceBadge(props: ProvenanceBadgeProps): React.ReactElement;

export interface ThinkingIndicatorProps {
  /** quiet < 3s, narrated 3–30s, estimated > 30s */
  level?: 'quiet' | 'narrated' | 'estimated';
  label?: string;
  /** What the agent is doing right now, in plain words. */
  step?: string;
  /** Seconds already elapsed. */
  elapsed?: number;
  /** Tick the elapsed timer every second. */
  live?: boolean;
  /** estimated only: e.g. "about 3 min left" */
  eta?: string;
  /** estimated only: 0–1 */
  progress?: number;
  onCancel?: () => void;
}
export declare function ThinkingIndicator(props: ThinkingIndicatorProps): React.ReactElement;

export interface StreamingTextProps { text: string; streaming?: boolean }
export declare function StreamingText(props: StreamingTextProps): React.ReactElement;

export interface ToolCallProps {
  name: string;
  /** The single most meaningful argument. */
  args?: string;
  status?: 'running' | 'done' | 'error';
  duration?: string;
  /** Raw output; makes the row expandable. */
  output?: string;
  defaultOpen?: boolean;
}
export declare function ToolCall(props: ToolCallProps): React.ReactElement;

export interface AgentStep {
  label: string;
  status?: 'pending' | 'active' | 'waiting' | 'done' | 'error';
  detail?: string;
  duration?: string;
  tools?: ToolCallProps[];
}
export interface AgentRunProps {
  /** What the person asked for. */
  title: string;
  steps: AgentStep[];
  elapsed?: number;
  live?: boolean;
  onStop?: () => void;
  defaultOpen?: boolean;
}
export declare function AgentRun(props: AgentRunProps): React.ReactElement;

export interface Source { n?: number; title: string; domain: string; snippet?: string }
export interface CitationProps { n: number; source: Source; /** Force the source card open. */ open?: boolean }
export declare function Citation(props: CitationProps): React.ReactElement;
export interface SourceListProps { sources: Source[] }
export declare function SourceList(props: SourceListProps): React.ReactElement;

export interface ModelOption { id: string; name: string; description?: string; badge?: string }
export interface ModelPickerProps { models: ModelOption[]; value?: string; defaultOpen?: boolean; onChange?: (id: string) => void }
export declare function ModelPicker(props: ModelPickerProps): React.ReactElement;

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
export declare function PromptInput(props: PromptInputProps): React.ReactElement;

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
export declare function ApprovalCard(props: ApprovalCardProps): React.ReactElement;

export interface ChoicePromptProps {
  agentName?: string;
  question: string;
  options: { label: string; description?: string; recommended?: boolean }[];
  onSubmit?: (option: { label: string }) => void;
  onSkip?: () => void;
}
export declare function ChoicePrompt(props: ChoicePromptProps): React.ReactElement;

export interface MessageProps {
  role: 'user' | 'assistant';
  author?: string;
  time?: string;
  provenance?: ProvenanceBadgeProps['kind'];
  footer?: React.ReactNode;
  children?: React.ReactNode;
}
export declare function Message(props: MessageProps): React.ReactElement;

export interface FeedbackBarProps {
  rating?: 'up' | 'down' | null;
  reasons?: string[];
  onRate?: (r: 'up' | 'down' | null) => void;
  onReason?: (r: string) => void;
  onCopy?: () => void;
  onRetry?: () => void;
}
export declare function FeedbackBar(props: FeedbackBarProps): React.ReactElement;

export interface FollowUpsProps { items: string[]; label?: string; onPick?: (text: string) => void }
export declare function FollowUps(props: FollowUpsProps): React.ReactElement;

export interface AIErrorProps {
  kind?: 'failed' | 'limit';
  /** Where it stopped: "Stopped at step 3 of 5". */
  title: string;
  /** The real cause, in one sentence. */
  reason?: string;
  completed?: string[];
  failedStep?: string;
  primaryLabel?: string;
  secondaryLabel?: string;
  onPrimary?: () => void;
  onSecondary?: () => void;
}
export declare function AIError(props: AIErrorProps): React.ReactElement;

export interface UsageMeterProps {
  label?: string;
  used: number;
  limit: number;
  unit?: string;
  resets?: string;
  actionLabel?: string;
  onAction?: () => void;
}
export declare function UsageMeter(props: UsageMeterProps): React.ReactElement;

export interface AutonomyControlProps {
  agentName?: string;
  /** Default 'risky'. Never default a new agent to 'auto'. */
  value?: 'ask' | 'risky' | 'auto';
  onChange?: (level: 'ask' | 'risky' | 'auto') => void;
  /** Actions that always need approval, at every level. */
  alwaysAsk?: string[];
}
export declare function AutonomyControl(props: AutonomyControlProps): React.ReactElement;

export interface ActionReceiptProps {
  /** The result, with real numbers. */
  title: string;
  agent?: string;
  time?: string;
  /** Seconds Undo stays available. Default 10. */
  undoSeconds?: number;
  /** Omit for actions that can't be reversed. */
  onUndo?: () => void;
  undoneTitle?: string;
  onView?: () => void;
  viewLabel?: string;
}
export declare function ActionReceipt(props: ActionReceiptProps): React.ReactElement;

export interface ProvenanceMeterProps { generated?: number; edited?: number; human?: number; unit?: string; label?: string; compact?: boolean }
export declare function ProvenanceMeter(props: ProvenanceMeterProps): React.ReactElement;

export interface SuggestionBlockProps {
  children: React.ReactNode;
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
export declare function SuggestionBlock(props: SuggestionBlockProps): React.ReactElement;

export interface MemoryNoticeProps { memory: string; updated?: boolean; agentName?: string; onForget?: () => void; onView?: () => void }
export declare function MemoryNotice(props: MemoryNoticeProps): React.ReactElement;

export interface IconProps { name: IconName; size?: number; className?: string }
export declare function Icon(props: IconProps): React.ReactElement;

declare global {
  interface Window {
    Tandem: {
      Button: typeof Button; Badge: typeof Badge; ProvenanceBadge: typeof ProvenanceBadge;
      ThinkingIndicator: typeof ThinkingIndicator; StreamingText: typeof StreamingText; AgentRun: typeof AgentRun; ToolCall: typeof ToolCall;
      Citation: typeof Citation; SourceList: typeof SourceList; PromptInput: typeof PromptInput; ModelPicker: typeof ModelPicker;
      ApprovalCard: typeof ApprovalCard; ChoicePrompt: typeof ChoicePrompt; Message: typeof Message; FeedbackBar: typeof FeedbackBar;
      FollowUps: typeof FollowUps; AIError: typeof AIError; UsageMeter: typeof UsageMeter; Icon: typeof Icon;
    };
  }
}
