import React, { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { XIcon } from 'lucide-react';
import { cn } from '../../utils/format';
import { MagneticButton } from './Button';

function useEscape(open: boolean, onClose: () => void) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [open, onClose]);
}

export function GlassModal({
  open,
  onClose,
  title,
  description,
  children,
  footer,
  size = 'md'








}: {open: boolean;onClose: () => void;title: string;description?: string;children?: React.ReactNode;footer?: React.ReactNode;size?: 'sm' | 'md' | 'lg' | 'xl';}) {
  useEscape(open, onClose);
  const width = { sm: 'max-w-md', md: 'max-w-xl', lg: 'max-w-3xl', xl: 'max-w-5xl' }[size];

  return (
    <AnimatePresence>
      {open &&
      <div className="fixed inset-0 z-[250] flex items-end justify-center p-0 sm:items-center sm:p-6">
          <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="absolute inset-0 bg-ink/25 backdrop-blur-md" />
        
          <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={title}
          initial={{ opacity: 0, y: 40, scale: 0.96, filter: 'blur(10px)' }}
          animate={{ opacity: 1, y: 0, scale: 1, filter: 'blur(0px)' }}
          exit={{ opacity: 0, y: 30, scale: 0.97 }}
          transition={{ type: 'spring', stiffness: 300, damping: 30 }}
          className={cn(
            'glass glass-sheen relative flex max-h-[92vh] w-full flex-col rounded-t-[28px] shadow-lift sm:rounded-[28px]',
            width
          )}>
          
            <header className="flex items-start justify-between gap-4 border-b border-white/60 px-6 py-5">
              <div>
                <h2 className="font-display text-lg font-semibold tracking-[-0.02em] text-ink">{title}</h2>
                {description && <p className="mt-1 text-sm text-ink-muted">{description}</p>}
              </div>
              <button
              onClick={onClose}
              aria-label="Close dialog"
              data-cursor="grow"
              className="rounded-xl p-2 text-ink-muted transition hover:bg-white/70 hover:text-ink">
              
                <XIcon className="h-4 w-4" />
              </button>
            </header>
            <div className="flex-1 overflow-y-auto px-6 py-5">{children}</div>
            {footer && <footer className="border-t border-white/60 px-6 py-4">{footer}</footer>}
          </motion.div>
        </div>
      }
    </AnimatePresence>);

}

export function Drawer({
  open,
  onClose,
  title,
  side = 'right',
  children,
  footer







}: {open: boolean;onClose: () => void;title: string;side?: 'right' | 'left';children: React.ReactNode;footer?: React.ReactNode;}) {
  useEscape(open, onClose);
  return (
    <AnimatePresence>
      {open &&
      <div className="fixed inset-0 z-[240]">
          <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="absolute inset-0 bg-ink/25 backdrop-blur-md" />
        
          <motion.aside
          role="dialog"
          aria-modal="true"
          aria-label={title}
          initial={{ x: side === 'right' ? '100%' : '-100%' }}
          animate={{ x: 0 }}
          exit={{ x: side === 'right' ? '100%' : '-100%' }}
          transition={{ type: 'spring', stiffness: 300, damping: 32 }}
          className={cn(
            'glass glass-sheen absolute inset-y-0 flex w-full max-w-md flex-col shadow-lift',
            side === 'right' ? 'right-0 sm:rounded-l-[28px]' : 'left-0 sm:rounded-r-[28px]'
          )}>
          
            <header className="flex items-center justify-between border-b border-white/60 px-5 py-4">
              <h2 className="font-display text-base font-semibold tracking-[-0.02em] text-ink">{title}</h2>
              <button
              onClick={onClose}
              aria-label="Close panel"
              data-cursor="grow"
              className="rounded-xl p-2 text-ink-muted transition hover:bg-white/70 hover:text-ink">
              
                <XIcon className="h-4 w-4" />
              </button>
            </header>
            <div className="flex-1 overflow-y-auto px-5 py-4">{children}</div>
            {footer && <footer className="border-t border-white/60 px-5 py-4">{footer}</footer>}
          </motion.aside>
        </div>
      }
    </AnimatePresence>);

}

export function ConfirmDialog({
  open,
  onClose,
  onConfirm,
  title,
  message,
  confirmLabel = 'Confirm',
  destructive








}: {open: boolean;onClose: () => void;onConfirm: () => void;title: string;message: string;confirmLabel?: string;destructive?: boolean;}) {
  return (
    <GlassModal
      open={open}
      onClose={onClose}
      title={title}
      size="sm"
      footer={
      <div className="flex justify-end gap-2">
          <MagneticButton variant="glass" size="sm" onClick={onClose}>
            Cancel
          </MagneticButton>
          <MagneticButton
          variant={destructive ? 'danger' : 'primary'}
          size="sm"
          onClick={() => {
            onConfirm();
            onClose();
          }}>
          
            {confirmLabel}
          </MagneticButton>
        </div>
      }>
      
      <p className="text-sm leading-relaxed text-ink-muted">{message}</p>
    </GlassModal>);

}