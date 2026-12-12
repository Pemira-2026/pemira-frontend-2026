import React from 'react';
import { Link } from 'react-router-dom';
import { twMerge } from 'tailwind-merge';

export type ButtonVariant =
  | 'primary' // navy solid — aksi utama
  | 'gold' // aksen sorotan
  | 'teal' // aksi keamanan / verifikasi
  | 'outline' // aksi sekunder
  | 'subtle' // aksi low-key
  | 'ghost' // teks saja
  | 'danger'; // aksi destruktif / logout

export type ButtonSize = 'sm' | 'md' | 'lg';

const BASE =
  'inline-flex items-center justify-center gap-2 border-2 font-black uppercase tracking-wide ' +
  'transition-all duration-150 select-none whitespace-nowrap ' +
  'active:translate-x-[2px] active:translate-y-[2px] active:shadow-none ' +
  'disabled:opacity-50 disabled:cursor-not-allowed disabled:active:translate-x-0 disabled:active:translate-y-0';

const VARIANTS: Record<ButtonVariant, string> = {
  primary: 'bg-ink text-white border-ink shadow-board-sm hover:bg-ink-deep hover:shadow-board',
  gold: 'bg-gold text-ink border-ink shadow-board-sm hover:bg-gold-deep hover:shadow-board',
  teal: 'bg-teal text-white border-ink shadow-board-sm hover:bg-teal-deep hover:shadow-board',
  outline: 'bg-white text-ink border-ink shadow-board-xs hover:bg-paper hover:shadow-board-sm',
  subtle: 'bg-mist text-ink border-line hover:bg-paper-2 hover:border-line-soft',
  ghost: 'bg-transparent text-muted border-transparent hover:bg-mist hover:text-ink',
  danger: 'bg-white text-clay border-clay shadow-board-xs hover:bg-clay hover:text-white hover:shadow-board-sm',
};

const SIZES: Record<ButtonSize, string> = {
  sm: 'text-[11px] px-3 py-2 rounded-xl',
  md: 'text-xs px-4 py-2.5 rounded-xl',
  lg: 'text-sm px-6 py-3.5 rounded-2xl',
};

interface CommonProps {
  variant?: ButtonVariant;
  size?: ButtonSize;
  fullWidth?: boolean;
  className?: string;
  children?: React.ReactNode;
  title?: string;
  id?: string;
  tabIndex?: number;
  'aria-label'?: string;
  'aria-pressed'?: boolean;
  'aria-expanded'?: boolean;
  onClick?: React.MouseEventHandler<HTMLElement>;
}

type ButtonProps = CommonProps &
  Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, keyof CommonProps> & {
    to?: string;
    href?: string;
  };

/**
 * Tombol tunggal untuk seluruh aplikasi: varian warna, ukuran, border & shadow
 * yang konsisten, plus state hover/focus/disabled yang seragam.
 *
 * - `to`  → navigasi internal (react-router)
 * - `href` → tautan eksternal
 * - lainnya → elemen <button>
 */
export const Button: React.FC<ButtonProps> = (props) => {
  const { variant = 'primary', size = 'md', fullWidth = false, className, children } = props;

  const classes = twMerge(
    BASE,
    VARIANTS[variant],
    SIZES[size],
    fullWidth && 'w-full',
    className
  );

  const { to, href, ...rest } = props as CommonProps &
    Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, keyof CommonProps> & {
      to?: string;
      href?: string;
    };

  if (to) {
    const { onClick, title, id, tabIndex } = rest;
    return (
      <Link
        to={to}
        className={classes}
        onClick={onClick as React.MouseEventHandler<HTMLAnchorElement>}
        title={title}
        id={id}
        tabIndex={tabIndex}
        aria-label={rest['aria-label']}
        aria-pressed={rest['aria-pressed']}
        aria-expanded={rest['aria-expanded']}
      >
        {children}
      </Link>
    );
  }

  if (href) {
    const { onClick, title, id, tabIndex } = rest;
    return (
      <a
        href={href}
        className={classes}
        onClick={onClick as React.MouseEventHandler<HTMLAnchorElement>}
        title={title}
        id={id}
        tabIndex={tabIndex}
        aria-label={rest['aria-label']}
      >
        {children}
      </a>
    );
  }

  return (
    <button
      className={classes}
      type="button"
      {...(rest as React.ButtonHTMLAttributes<HTMLButtonElement>)}
    >
      {children}
    </button>
  );
};
