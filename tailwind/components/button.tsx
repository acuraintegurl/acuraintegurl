import * as React from 'react';
import { cn, focusRing, Icon, type IconName } from '../lib/utils';

const VARIANTS = {
  quiet: 'border-line-strong bg-surface-raised text-ink hover:bg-surface-sunken',
  primary: 'border-ink bg-ink text-on-ink hover:opacity-[.88]',
  ghost: 'border-transparent bg-transparent text-ink hover:bg-surface-sunken',
  danger: 'border-transparent bg-transparent text-danger hover:bg-surface-sunken',
} as const;
const SIZES = {
  md: 'h-9 px-3 rounded-md text-[14px]',
  sm: 'h-7 px-2 rounded-sm text-[13px]',
} as const;

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  /** primary = ink fill, once per view. danger = ghost with danger text (Deny, Delete). Default quiet. */
  variant?: keyof typeof VARIANTS;
  size?: keyof typeof SIZES;
  icon?: IconName;
}

export const buttonClass = (variant: keyof typeof VARIANTS = 'quiet', size: keyof typeof SIZES = 'md') =>
  cn('inline-flex items-center gap-2 whitespace-nowrap border font-medium leading-5 cursor-pointer disabled:cursor-not-allowed disabled:opacity-[.45]', focusRing, VARIANTS[variant], SIZES[size]);

export function Button({ variant = 'quiet', size = 'md', icon, className, children, type = 'button', ...rest }: ButtonProps) {
  return (
    <button type={type} {...rest} className={cn(buttonClass(variant, size), className)}>
      {icon ? <Icon name={icon} /> : null}
      {children}
    </button>
  );
}

/** 32px square icon button. aria-pressed="true" shows the agent-soft selected state. */
export function IconButton({ className, type = 'button', ...rest }: React.ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button
      type={type}
      {...rest}
      className={cn('inline-grid size-8 place-items-center rounded-md p-0 text-ink-muted cursor-pointer hover:bg-surface-sunken hover:text-ink aria-pressed:bg-agent-soft aria-pressed:text-agent', focusRing, className)}
    />
  );
}
