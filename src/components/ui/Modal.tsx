import React, { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { X } from 'lucide-react';
import { twMerge } from 'tailwind-merge';

export type ModalSize = 'sm' | 'md' | 'lg' | 'xl';

const SIZES: Record<ModalSize, string> = {
  sm: 'max-w-sm',
  md: 'max-w-lg',
  lg: 'max-w-2xl',
  xl: 'max-w-3xl',
};

interface ModalProps {
  isOpen: boolean;
  onClose?: () => void;
  size?: ModalSize;
  title?: React.ReactNode;
  subtitle?: React.ReactNode;
  icon?: React.ReactNode;
  children?: React.ReactNode;
  footer?: React.ReactNode;
  /** Sembunyikan tombol close di kanan atas (mis. alur yang wajibolving). */
  hideClose?: boolean;
  className?: string;
  bodyClassName?: string;
}

/**
 * Shell modal yang konsisten: backdrop blur, panel tactile, tombol close,
 * dukungan Escape, dan scroll-lock body.
 */
export const Modal: React.FC<ModalProps> = ({
  isOpen,
  onClose,
  size = 'md',
  title,
  subtitle,
  icon,
  children,
  footer,
  hideClose = false,
  className,
  bodyClassName,
}) => {
  // Tutup dengan Escape + kunci scroll body saat modal terbuka
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && onClose) onClose();
    };

    document.addEventListener('keydown', handleKeyDown);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 overflow-y-auto">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-ink/70 backdrop-blur-sm"
            onClick={onClose}
            aria-hidden="true"
          />

          <motion.div
            role="dialog"
            aria-modal="true"
            initial={{ opacity: 0, scale: 0.94, y: 24 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 24 }}
            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
            className={twMerge(
              'relative w-full bg-white text-ink rounded-3xl border-4 border-ink shadow-board-xl',
              'overflow-hidden flex flex-col max-h-[92vh] z-10',
              SIZES[size],
              className
            )}
          >
            {(title || !hideClose) && (
              <div className="flex items-start justify-between gap-3 px-5 sm:px-6 py-4 border-b-2 border-line bg-paper-2 shrink-0">
                <div className="flex items-center gap-3 min-w-0">
                  {icon}
                  <div className="min-w-0">
                    {title && (
                      <h2 className="font-black text-base sm:text-lg text-ink leading-tight">{title}</h2>
                    )}
                    {subtitle && <p className="text-xs text-muted font-semibold mt-0.5">{subtitle}</p>}
                  </div>
                </div>

                {!hideClose && onClose && (
                  <button
                    type="button"
                    onClick={onClose}
                    aria-label="Tutup dialog"
                    className="shrink-0 p-2 text-muted hover:text-ink hover:bg-mist rounded-xl border-2 border-line transition-colors"
                  >
                    <X className="w-4 h-4" />
                  </button>
                )}
              </div>
            )}

            <div className={twMerge('overflow-y-auto', bodyClassName)}>{children}</div>

            {footer && (
              <div className="px-5 sm:px-6 py-4 border-t-2 border-line bg-white shrink-0">{footer}</div>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
