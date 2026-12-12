import React from 'react';
import { twMerge } from 'tailwind-merge';

export type PanelTone = 'white' | 'paper' | 'ink' | 'teal' | 'gold' | 'danger' | 'success';
export type PanelSize = 'sm' | 'md' | 'lg';

const TONES: Record<PanelTone, string> = {
  white: 'bg-white text-ink border-ink',
  paper: 'bg-paper-2 text-ink border-ink',
  ink: 'bg-ink text-white border-ink-deep',
  teal: 'bg-teal-soft text-ink border-teal',
  gold: 'bg-gold-soft text-ink border-gold',
  danger: 'bg-danger-soft text-danger border-danger',
  success: 'bg-success-soft text-success border-success',
};

const SIZES: Record<PanelSize, string> = {
  sm: 'border-2 shadow-board-xs rounded-2xl',
  md: 'border-3 shadow-board rounded-2xl',
  lg: 'border-4 shadow-board-lg rounded-3xl',
};

interface PanelProps extends React.HTMLAttributes<HTMLDivElement> {
  tone?: PanelTone;
  size?: PanelSize;
  children?: React.ReactNode;
}

/** Wadah panel tactile dengan border, radius & shadow yang seragam. */
export const Panel: React.FC<PanelProps> = ({
  tone = 'white',
  size = 'md',
  className,
  children,
  ...rest
}) => (
  <div className={twMerge(TONES[tone], SIZES[size], className)} {...rest}>
    {children}
  </div>
);

interface PanelHeaderProps {
  title?: React.ReactNode;
  subtitle?: React.ReactNode;
  icon?: React.ReactNode;
  action?: React.ReactNode;
  className?: string;
}

/** Header panel: ikon + judul + deskripsi + aksi di kanan. */
export const PanelHeader: React.FC<PanelHeaderProps> = ({
  title,
  subtitle,
  icon,
  action,
  className,
}) => (
  <div className={twMerge('flex items-center justify-between gap-3 border-b-2 border-line pb-4', className)}>
    <div className="flex items-center gap-3 min-w-0">
      {icon}
      <div className="min-w-0">
        {title && <div className="font-black text-ink text-base sm:text-lg leading-tight">{title}</div>}
        {subtitle && <div className="text-xs text-muted font-semibold mt-0.5">{subtitle}</div>}
      </div>
    </div>
    {action}
  </div>
);
