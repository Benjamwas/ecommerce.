import React, { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { cn } from '../../utils/format';

type Variant = 'primary' | 'glass' | 'ghost' | 'dark' | 'danger';
type Size = 'sm' | 'md' | 'lg';

interface Ripple {
  id: number;
  x: number;
  y: number;
}

const variants: Record<Variant, string> = {
  primary: 'bg-ink text-white hover:bg-black shadow-lift',
  glass: 'glass text-ink hover:bg-white/80 shadow-glass',
  ghost: 'text-ink hover:bg-black/5',
  dark: 'bg-white/10 text-white border border-white/20 hover:bg-white/20 backdrop-blur',
  danger: 'bg-rose-500 text-white hover:bg-rose-600 shadow-lift'
};

const sizes: Record<Size, string> = {
  sm: 'h-9 px-4 text-[13px] rounded-xl',
  md: 'h-11 px-5 text-sm rounded-2xl',
  lg: 'h-14 px-8 text-[15px] rounded-3xl'
};

interface MagneticButtonProps {
  variant?: Variant;
  size?: Size;
  magnetic?: boolean;
  to?: string;
  href?: string;
  type?: 'button' | 'submit';
  disabled?: boolean;
  className?: string;
  onClick?: (e: React.MouseEvent) => void;
  children: React.ReactNode;
  'aria-label'?: string;
}

/** Magnetic, ripple-reactive button used across the whole store. */
export function MagneticButton({
  variant = 'primary',
  size = 'md',
  magnetic = true,
  to,
  href,
  type = 'button',
  disabled,
  className,
  onClick,
  children,
  ...aria
}: MagneticButtonProps) {
  const ref = useRef<HTMLElement | null>(null);
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const [ripples, setRipples] = useState<Ripple[]>([]);

  const handleMove = (e: React.MouseEvent) => {
    if (!magnetic || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    setOffset({
      x: (e.clientX - (rect.left + rect.width / 2)) / rect.width * 12,
      y: (e.clientY - (rect.top + rect.height / 2)) / rect.height * 12
    });
  };

  const handleClick = (e: React.MouseEvent) => {
    if (ref.current) {
      const rect = ref.current.getBoundingClientRect();
      const id = Date.now();
      setRipples((prev) => [...prev, { id, x: e.clientX - rect.left, y: e.clientY - rect.top }]);
      window.setTimeout(() => setRipples((prev) => prev.filter((r) => r.id !== id)), 650);
    }
    onClick?.(e);
  };

  const inner =
  <>
      <span className="relative z-10 inline-flex items-center justify-center gap-2 whitespace-nowrap">{children}</span>
      {ripples.map((r) =>
    <motion.span
      key={r.id}
      initial={{ opacity: 0.45, scale: 0 }}
      animate={{ opacity: 0, scale: 4 }}
      transition={{ duration: 0.62, ease: 'easeOut' }}
      className="pointer-events-none absolute h-24 w-24 rounded-full bg-current"
      style={{ left: r.x - 48, top: r.y - 48 }} />

    )}
    </>;


  const classes = cn(
    'group relative inline-flex select-none items-center justify-center overflow-hidden font-medium tracking-[-0.01em] transition-colors duration-300',
    'disabled:cursor-not-allowed disabled:opacity-50',
    variants[variant],
    sizes[size],
    className
  );

  const motionProps = {
    animate: { x: offset.x, y: offset.y },
    transition: { type: 'spring' as const, stiffness: 260, damping: 18, mass: 0.5 },
    onMouseMove: handleMove,
    onMouseLeave: () => setOffset({ x: 0, y: 0 }),
    onClick: handleClick,
    className: classes,
    'data-cursor': 'grow',
    ...aria
  };

  if (to && !disabled) {
    return (
      <motion.div
        {...motionProps}
        ref={ref as React.Ref<HTMLDivElement>}
        className={cn(motionProps.className, 'p-0')}
        style={{ display: 'inline-flex' }}>
        
        <Link to={to} className="absolute inset-0 z-20" aria-label={aria['aria-label']} />
        {inner}
      </motion.div>);

  }

  if (href) {
    return (
      <motion.a {...motionProps} href={href} ref={ref as React.Ref<HTMLAnchorElement>}>
        {inner}
      </motion.a>);

  }

  return (
    <motion.button {...motionProps} type={type} disabled={disabled} ref={ref as React.Ref<HTMLButtonElement>}>
      {inner}
    </motion.button>);

}

export function IconButton({
  label,
  onClick,
  children,
  className,
  badge,
  to







}: {label: string;onClick?: () => void;children: React.ReactNode;className?: string;badge?: number;to?: string;}) {
  const content =
  <>
      {children}
      {badge !== undefined && badge > 0 &&
    <span className="absolute -right-0.5 -top-0.5 flex h-[18px] min-w-[18px] items-center justify-center rounded-full bg-electric px-1 text-[10px] font-semibold text-white shadow-glow">
          {badge}
        </span>
    }
    </>;

  const classes = cn(
    'relative inline-flex h-10 w-10 items-center justify-center rounded-2xl text-ink transition-all duration-300 hover:bg-white/70 hover:shadow-soft active:scale-95',
    className
  );
  if (to) {
    return (
      <Link to={to} aria-label={label} title={label} className={classes} data-cursor="grow">
        {content}
      </Link>);

  }
  return (
    <button type="button" aria-label={label} title={label} onClick={onClick} className={classes} data-cursor="grow">
      {content}
    </button>);

}