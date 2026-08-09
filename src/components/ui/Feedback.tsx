import React from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { AlertTriangleIcon, CheckCircle2Icon, InfoIcon, Loader2Icon, XIcon } from 'lucide-react';
import { useStore } from '../../contexts/StoreContext';
import { cn } from '../../utils/format';
import { GlassCard } from './Glass';

export function Skeleton({ className }: {className?: string;}) {
  return (
    <div className={cn('relative overflow-hidden rounded-2xl bg-black/[0.055]', className)}>
      <div className="absolute inset-0 -translate-x-full animate-shimmer bg-gradient-to-r from-transparent via-white/70 to-transparent" />
    </div>);

}

export function ProductCardSkeleton() {
  return (
    <GlassCard className="p-4">
      <Skeleton className="aspect-[4/5] w-full rounded-2xl" />
      <Skeleton className="mt-4 h-3 w-1/3" />
      <Skeleton className="mt-3 h-4 w-3/4" />
      <Skeleton className="mt-3 h-4 w-1/2" />
    </GlassCard>);

}

export function PageLoader({ label = 'Preparing your experience' }: {label?: string;}) {
  return (
    <div className="flex min-h-[60vh] w-full flex-col items-center justify-center gap-6">
      <div className="relative h-16 w-16">
        <motion.span
          className="absolute inset-0 rounded-full border-2 border-transparent border-t-electric border-r-grape"
          animate={{ rotate: 360 }}
          transition={{ duration: 1.1, repeat: Infinity, ease: 'linear' }} />
        
        <motion.span
          className="absolute inset-2 rounded-full border-2 border-transparent border-b-aqua border-l-emerald2"
          animate={{ rotate: -360 }}
          transition={{ duration: 1.6, repeat: Infinity, ease: 'linear' }} />
        
        <span className="absolute inset-[38%] rounded-full bg-ink" />
      </div>
      <p className="text-sm font-medium tracking-[-0.01em] text-ink-muted">{label}</p>
    </div>);

}

export function InlineSpinner({ className }: {className?: string;}) {
  return <Loader2Icon className={cn('h-4 w-4 animate-spin', className)} />;
}

export function EmptyState({
  icon,
  title,
  description,
  action





}: {icon: React.ReactNode;title: string;description: string;action?: React.ReactNode;}) {
  return (
    <GlassCard className="flex flex-col items-center justify-center gap-4 px-8 py-16 text-center">
      <div className="flex h-14 w-14 items-center justify-center rounded-3xl bg-white/70 text-ink-faint shadow-soft">{icon}</div>
      <div>
        <h3 className="font-display text-lg font-semibold text-ink">{title}</h3>
        <p className="mx-auto mt-1.5 max-w-sm text-sm leading-relaxed text-ink-muted">{description}</p>
      </div>
      {action}
    </GlassCard>);

}

export function ErrorState({ title, description, onRetry }: {title: string;description: string;onRetry?: () => void;}) {
  return (
    <GlassCard className="flex flex-col items-center gap-4 px-8 py-14 text-center">
      <div className="flex h-14 w-14 items-center justify-center rounded-3xl bg-rose-50 text-rose-500">
        <AlertTriangleIcon className="h-6 w-6" />
      </div>
      <div>
        <h3 className="font-display text-lg font-semibold text-ink">{title}</h3>
        <p className="mx-auto mt-1.5 max-w-sm text-sm text-ink-muted">{description}</p>
      </div>
      {onRetry &&
      <button onClick={onRetry} className="text-sm font-semibold text-electric hover:underline" data-cursor="grow">
          Try again
        </button>
      }
    </GlassCard>);

}

const toastIcon = {
  success: <CheckCircle2Icon className="h-[18px] w-[18px] text-emerald2" />,
  error: <AlertTriangleIcon className="h-[18px] w-[18px] text-rose-500" />,
  info: <InfoIcon className="h-[18px] w-[18px] text-electric" />
};

export function Toaster() {
  const { toasts, dismissToast } = useStore();
  return (
    <div
      aria-live="polite"
      className="pointer-events-none fixed bottom-24 right-4 z-[300] flex w-[min(22rem,calc(100vw-2rem))] flex-col gap-2 sm:bottom-6">
      
      <AnimatePresence>
        {toasts.map((t) =>
        <motion.div
          key={t.id}
          layout
          initial={{ opacity: 0, y: 24, scale: 0.94, filter: 'blur(8px)' }}
          animate={{ opacity: 1, y: 0, scale: 1, filter: 'blur(0px)' }}
          exit={{ opacity: 0, x: 40, scale: 0.96 }}
          transition={{ type: 'spring', stiffness: 340, damping: 28 }}
          className="glass glass-sheen pointer-events-auto flex items-start gap-3 rounded-2xl px-4 py-3 shadow-lift">
          
            <span className="mt-0.5">{toastIcon[t.variant]}</span>
            <div className="min-w-0 flex-1">
              <p className="text-sm font-semibold tracking-[-0.01em] text-ink">{t.title}</p>
              {t.description && <p className="truncate text-xs text-ink-muted">{t.description}</p>}
            </div>
            <button
            onClick={() => dismissToast(t.id)}
            aria-label="Dismiss notification"
            className="rounded-lg p-1 text-ink-faint transition hover:bg-black/5 hover:text-ink">
            
              <XIcon className="h-3.5 w-3.5" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>);

}