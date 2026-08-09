import React from 'react';
import { motion, HTMLMotionProps } from 'framer-motion';
import { cn } from '../../utils/format';

interface GlassCardProps extends HTMLMotionProps<'div'> {
  tone?: 'light' | 'dark';
  hover?: boolean;
  tilt?: boolean;
  className?: string;
  children?: React.ReactNode;
}

/** Layered translucent panel — the base surface of the whole interface. */
export function GlassCard({ tone = 'light', hover = false, tilt = false, className, children, ...rest }: GlassCardProps) {
  const [transform, setTransform] = React.useState('');

  const onMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!tilt) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    setTransform(`perspective(900px) rotateY(${px * 7}deg) rotateX(${-py * 7}deg)`);
  };

  return (
    <motion.div
      {...rest}
      onMouseMove={onMove}
      onMouseLeave={() => setTransform('')}
      style={{ transform: transform || undefined, ...(rest.style as object) }}
      className={cn(
        'glass glass-sheen rounded-3xl shadow-glass transition-[transform,box-shadow] duration-500 ease-out',
        tone === 'dark' && 'glass-dark text-white',
        hover && 'hover:-translate-y-1 hover:shadow-lift',
        className
      )}>
      
      {children}
    </motion.div>);

}

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = 'left',
  action






}: {eyebrow?: string;title: string;subtitle?: string;align?: 'left' | 'center';action?: React.ReactNode;}) {
  return (
    <div
      className={cn(
        'flex flex-col gap-4 md:flex-row md:items-end md:justify-between',
        align === 'center' && 'md:flex-col md:items-center text-center'
      )}>
      
      <div className={cn('max-w-2xl', align === 'center' && 'mx-auto')}>
        {eyebrow &&
        <span className="mb-3 inline-flex items-center gap-2 rounded-full border border-white/70 bg-white/60 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-ink-muted backdrop-blur">
            {eyebrow}
          </span>
        }
        <h2 className="font-display text-3xl font-semibold tracking-[-0.02em] text-ink sm:text-4xl md:text-[2.6rem] text-balance">
          {title}
        </h2>
        {subtitle && <p className="mt-3 text-[15px] leading-relaxed text-ink-muted">{subtitle}</p>}
      </div>
      {action}
    </div>);

}

export function Divider({ className }: {className?: string;}) {
  return <div className={cn('h-px w-full bg-gradient-to-r from-transparent via-black/10 to-transparent', className)} />;
}