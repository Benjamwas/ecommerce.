import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronDownIcon, ChevronLeftIcon, ChevronRightIcon, StarIcon } from 'lucide-react';
import { cn } from '../../utils/format';

export function Rating({ value, count, size = 'sm' }: {value: number;count?: number;size?: 'sm' | 'md';}) {
  const dim = size === 'sm' ? 'h-3.5 w-3.5' : 'h-4 w-4';
  return (
    <div className="flex items-center gap-1.5" aria-label={`Rated ${value} out of 5`}>
      <div className="flex items-center gap-0.5">
        {[1, 2, 3, 4, 5].map((i) =>
        <StarIcon
          key={i}
          className={cn(dim, i <= Math.round(value) ? 'fill-amber-400 text-amber-400' : 'text-black/15')}
          aria-hidden />

        )}
      </div>
      <span className={cn('font-medium text-ink-muted', size === 'sm' ? 'text-xs' : 'text-sm')}>
        {value.toFixed(1)}
        {count !== undefined && <span className="text-ink-faint"> ({count.toLocaleString()})</span>}
      </span>
    </div>);

}

type BadgeTone = 'blue' | 'purple' | 'cyan' | 'emerald' | 'rose' | 'neutral' | 'amber';

const tones: Record<BadgeTone, string> = {
  blue: 'bg-electric/12 text-[#0a6cd0] ring-electric/20',
  purple: 'bg-grape/12 text-[#5b3fd6] ring-grape/20',
  cyan: 'bg-aqua/14 text-[#0e7f96] ring-aqua/25',
  emerald: 'bg-emerald2/12 text-[#07845c] ring-emerald2/20',
  rose: 'bg-rose-500/12 text-rose-600 ring-rose-500/20',
  amber: 'bg-amber-400/16 text-amber-700 ring-amber-400/25',
  neutral: 'bg-black/[0.055] text-ink-muted ring-black/5'
};

export function Badge({
  children,
  tone = 'neutral',
  className




}: {children: React.ReactNode;tone?: BadgeTone;className?: string;}) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-semibold tracking-[-0.01em] ring-1',
        tones[tone],
        className
      )}>
      
      {children}
    </span>);

}

export function GradientBadge({ children, className }: {children: React.ReactNode;className?: string;}) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1 rounded-full bg-gradient-to-r from-electric to-grape px-2.5 py-1 text-[11px] font-semibold text-white shadow-glow',
        className
      )}>
      
      {children}
    </span>);

}

export function Tabs({
  tabs,
  active,
  onChange,
  className





}: {tabs: {id: string;label: string;icon?: React.ReactNode;}[];active: string;onChange: (id: string) => void;className?: string;}) {
  return (
    <div
      role="tablist"
      className={cn('no-scrollbar flex gap-1 overflow-x-auto rounded-3xl border border-white/70 bg-white/55 p-1 backdrop-blur', className)}>
      
      {tabs.map((tab) =>
      <button
        key={tab.id}
        role="tab"
        aria-selected={active === tab.id}
        onClick={() => onChange(tab.id)}
        data-cursor="grow"
        className={cn(
          'relative flex shrink-0 items-center gap-2 rounded-[20px] px-4 py-2 text-sm font-medium transition-colors duration-300',
          active === tab.id ? 'text-ink' : 'text-ink-muted hover:text-ink'
        )}>
        
          {active === tab.id &&
        <motion.span
          layoutId={`tab-pill-${tabs.map((t) => t.id).join('')}`}
          transition={{ type: 'spring', stiffness: 380, damping: 32 }}
          className="absolute inset-0 rounded-[20px] bg-white shadow-soft" />

        }
          <span className="relative z-10 inline-flex items-center gap-2">
            {tab.icon}
            {tab.label}
          </span>
        </button>
      )}
    </div>);

}

export function Accordion({ items }: {items: {q: string;a: string;}[];}) {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <div className="divide-y divide-black/5">
      {items.map((item, i) =>
      <div key={item.q}>
          <button
          onClick={() => setOpen(open === i ? null : i)}
          aria-expanded={open === i}
          data-cursor="grow"
          className="flex w-full items-center justify-between gap-4 py-5 text-left">
          
            <span className="font-display text-[15px] font-semibold text-ink">{item.q}</span>
            <ChevronDownIcon className={cn('h-4 w-4 shrink-0 text-ink-muted transition-transform duration-300', open === i && 'rotate-180')} />
          </button>
          <AnimatePresence initial={false}>
            {open === i &&
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden">
            
                <p className="pb-5 pr-8 text-sm leading-relaxed text-ink-muted">{item.a}</p>
              </motion.div>
          }
          </AnimatePresence>
        </div>
      )}
    </div>);

}

export function Breadcrumbs({ items }: {items: {label: string;to?: string;}[];}) {
  return (
    <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1.5 text-[13px] text-ink-muted">
      {items.map((item, i) =>
      <React.Fragment key={item.label}>
          {i > 0 && <ChevronRightIcon className="h-3.5 w-3.5 text-ink-faint" aria-hidden />}
          {item.to ?
        <Link to={item.to} className="transition hover:text-ink">
              {item.label}
            </Link> :

        <span className="font-medium text-ink">{item.label}</span>
        }
        </React.Fragment>
      )}
    </nav>);

}

export function Pagination({ page, pages, onChange }: {page: number;pages: number;onChange: (p: number) => void;}) {
  if (pages <= 1) return null;
  return (
    <nav aria-label="Pagination" className="flex items-center justify-center gap-1.5">
      <button
        onClick={() => onChange(Math.max(1, page - 1))}
        disabled={page === 1}
        aria-label="Previous page"
        className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/70 bg-white/60 text-ink transition hover:bg-white disabled:opacity-40">
        
        <ChevronLeftIcon className="h-4 w-4" />
      </button>
      {Array.from({ length: pages }, (_, i) => i + 1).map((p) =>
      <button
        key={p}
        onClick={() => onChange(p)}
        aria-current={p === page ? 'page' : undefined}
        className={cn(
          'h-9 min-w-9 rounded-xl px-3 text-sm font-medium transition',
          p === page ? 'bg-ink text-white shadow-lift' : 'border border-white/70 bg-white/60 text-ink-muted hover:bg-white hover:text-ink'
        )}>
        
          {p}
        </button>
      )}
      <button
        onClick={() => onChange(Math.min(pages, page + 1))}
        disabled={page === pages}
        aria-label="Next page"
        className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/70 bg-white/60 text-ink transition hover:bg-white disabled:opacity-40">
        
        <ChevronRightIcon className="h-4 w-4" />
      </button>
    </nav>);

}

export function ProgressBar({ value, tone = 'blue' }: {value: number;tone?: 'blue' | 'emerald' | 'amber' | 'rose';}) {
  const bg = {
    blue: 'bg-electric',
    emerald: 'bg-emerald2',
    amber: 'bg-amber-400',
    rose: 'bg-rose-500'
  }[tone];
  return (
    <div className="h-1.5 w-full overflow-hidden rounded-full bg-black/[0.07]">
      <motion.div
        initial={{ width: 0 }}
        whileInView={{ width: `${Math.min(value, 100)}%` }}
        viewport={{ once: true }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        className={cn('h-full rounded-full', bg)} />
      
    </div>);

}