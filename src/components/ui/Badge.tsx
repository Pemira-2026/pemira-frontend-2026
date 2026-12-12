import React from 'react';
import { twMerge } from 'tailwind-merge';

export type BadgeTone =
  | 'ink'
  | 'gold'
  | 'teal'
  | 'clay'
  | 'success'
  | 'warn'
  | 'danger'
  | 'neutral';

const TONES: Record<BadgeTone, string> = {
  ink: 'bg-ink text-white border-ink',
  gold: 'bg-gold text-ink border-ink',
  teal: 'bg-teal text-white border-ink',
  clay: 'bg-clay text-white border-ink',
  success: 'bg-success-soft text-success border-success-line',
  warn: 'bg-warn-soft text-warn border-warn-line',
  danger: 'bg-danger-soft text-danger border-danger-line',
  neutral: 'bg-paper text-muted border-line',
};

interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  tone?: BadgeTone;
  size?: 'sm' | 'md';
  icon?: React.ReactNode;
  children?: React.ReactNode;
}

/** Label status seragam (pill) untuk seluruh aplikasi. */
export const Badge: React.FC<BadgeProps> = ({
  tone = 'neutral',
  size = 'sm',
  icon,
  className,
  children,
  ...rest
}) => (
  <span
    className={twMerge(
      'inline-flex items-center gap-1.5 rounded-full border font-bold uppercase tracking-wide whitespace-nowrap',
      size === 'sm' ? 'text-[10px] px-2 py-0.5' : 'text-xs px-3 py-1',
      TONES[tone],
      className
    )}
    {...rest}
  >
    {icon}
    {children}
  </span>
);
