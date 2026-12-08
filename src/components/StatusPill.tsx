import { cva, type VariantProps } from 'class-variance-authority';
import { ReactNode } from 'react';

const pill = cva('inline-flex items-center gap-1.5 rounded-pill px-2.5 py-1 text-caption font-medium', {
  variants: {
    status: {
      ok: 'bg-success-500/10 text-success-500',
      warn: 'bg-warning-500/10 text-warning-500',
      bad: 'bg-danger-500/10 text-danger-500',
      info: 'bg-brand-500/10 text-brand-500',
      neutral: 'bg-gray-100 text-text-secondary',
    },
  },
  defaultVariants: { status: 'neutral' },
});

const ICON: Record<string, string> = { ok: '✓', warn: '⚠', bad: '✕', info: 'ℹ', neutral: '•' };

export interface StatusPillProps extends VariantProps<typeof pill> {
  children: ReactNode;
  showIcon?: boolean;
}

export function StatusPill({ status = 'neutral', children, showIcon = true }: StatusPillProps) {
  return (
    <span className={pill({ status })}>
      {showIcon && <span aria-hidden>{ICON[status as string]}</span>}
      {children}
    </span>
  );
}
