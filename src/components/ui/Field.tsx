import React, { useId, useState } from 'react';
import { motion } from 'framer-motion';
import { CheckIcon, ChevronDownIcon } from 'lucide-react';
import { cn } from '../../utils/format';

/** Animated input with an iOS-style floating label. */
export function Field({
  label,
  value,
  onChange,
  type = 'text',
  placeholder,
  hint,
  error,
  required,
  className,
  icon,
  inputMode












}: {label: string;value: string;onChange: (v: string) => void;type?: string;placeholder?: string;hint?: string;error?: string;required?: boolean;className?: string;icon?: React.ReactNode;inputMode?: 'text' | 'numeric' | 'tel' | 'email';}) {
  const id = useId();
  const [focused, setFocused] = useState(false);
  const lifted = focused || value.length > 0;

  return (
    <div className={cn('w-full', className)}>
      <div
        className={cn(
          'relative rounded-2xl border bg-white/65 backdrop-blur transition-all duration-300',
          focused ? 'border-electric/60 shadow-glow' : 'border-white/70 shadow-soft',
          error && 'border-rose-400'
        )}>
        
        <label
          htmlFor={id}
          className={cn(
            'pointer-events-none absolute left-4 origin-left text-ink-muted transition-all duration-200',
            !!icon && 'left-11',
            lifted ? 'top-1.5 text-[11px] font-semibold uppercase tracking-[0.1em]' : 'top-1/2 -translate-y-1/2 text-sm'
          )}>
          
          {label}
          {required && <span className="text-rose-500"> *</span>}
        </label>
        {icon && <span className="absolute left-4 top-1/2 -translate-y-1/2 text-ink-faint">{icon}</span>}
        <input
          id={id}
          type={type}
          inputMode={inputMode}
          value={value}
          required={required}
          aria-invalid={!!error}
          placeholder={lifted ? placeholder : undefined}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          onChange={(e) => onChange(e.target.value)}
          className={cn(
            'h-14 w-full bg-transparent px-4 pt-5 pb-1.5 text-[15px] text-ink outline-none placeholder:text-ink-faint',
            !!icon && 'pl-11'
          )} />
        
      </div>
      {(hint || error) &&
      <p className={cn('mt-1.5 px-1 text-xs', error ? 'text-rose-500' : 'text-ink-faint')}>{error ?? hint}</p>
      }
    </div>);

}

export function TextArea({
  label,
  value,
  onChange,
  rows = 4,
  hint,
  className







}: {label: string;value: string;onChange: (v: string) => void;rows?: number;hint?: string;className?: string;}) {
  const id = useId();
  return (
    <div className={cn('w-full', className)}>
      <label htmlFor={id} className="mb-1.5 block px-1 text-[11px] font-semibold uppercase tracking-[0.1em] text-ink-muted">
        {label}
      </label>
      <textarea
        id={id}
        rows={rows}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full rounded-2xl border border-white/70 bg-white/65 p-4 text-[15px] leading-relaxed text-ink shadow-soft outline-none backdrop-blur transition focus:border-electric/60 focus:shadow-glow" />
      
      {hint && <p className="mt-1.5 px-1 text-xs text-ink-faint">{hint}</p>}
    </div>);

}

export function Select({
  label,
  value,
  onChange,
  options,
  className






}: {label: string;value: string;onChange: (v: string) => void;options: {label: string;value: string;}[];className?: string;}) {
  const id = useId();
  return (
    <div className={cn('w-full', className)}>
      <label htmlFor={id} className="mb-1.5 block px-1 text-[11px] font-semibold uppercase tracking-[0.1em] text-ink-muted">
        {label}
      </label>
      <div className="relative">
        <select
          id={id}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="h-12 w-full appearance-none rounded-2xl border border-white/70 bg-white/65 pl-4 pr-10 text-[15px] text-ink shadow-soft outline-none backdrop-blur transition focus:border-electric/60 focus:shadow-glow">
          
          {options.map((o) =>
          <option key={o.value} value={o.value}>
              {o.label}
            </option>
          )}
        </select>
        <ChevronDownIcon className="pointer-events-none absolute right-4 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-faint" />
      </div>
    </div>);

}

export function Switch({
  checked,
  onChange,
  label,
  ariaLabel





}: {checked: boolean;onChange: (v: boolean) => void;label: string;ariaLabel?: string;}) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={ariaLabel ?? (label || undefined)}
      onClick={() => onChange(!checked)}
      data-cursor="grow"
      className="flex items-center gap-3 text-left">
      
      <span
        className={cn(
          'relative flex h-7 w-12 shrink-0 items-center rounded-full px-0.5 transition-colors duration-300',
          checked ? 'bg-emerald2' : 'bg-black/15'
        )}>
        
        <motion.span
          layout
          transition={{ type: 'spring', stiffness: 500, damping: 32 }}
          className={cn('h-6 w-6 rounded-full bg-white shadow-soft', checked && 'ml-auto')} />
        
      </span>
      {label && <span className="text-sm font-medium text-ink">{label}</span>}
    </button>);

}

export function Checkbox({ checked, onChange, label }: {checked: boolean;onChange: (v: boolean) => void;label: React.ReactNode;}) {
  return (
    <button type="button" role="checkbox" aria-checked={checked} onClick={() => onChange(!checked)} className="flex items-start gap-3 text-left">
      <span
        className={cn(
          'mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md border transition-all duration-200',
          checked ? 'border-electric bg-electric text-white' : 'border-black/20 bg-white/70'
        )}>
        
        {checked && <CheckIcon className="h-3 w-3" strokeWidth={3} />}
      </span>
      <span className="text-sm leading-snug text-ink-muted">{label}</span>
    </button>);

}

export function RadioCard({
  selected,
  onSelect,
  title,
  description,
  icon,
  right







}: {selected: boolean;onSelect: () => void;title: string;description?: string;icon?: React.ReactNode;right?: React.ReactNode;}) {
  return (
    <button
      type="button"
      role="radio"
      aria-checked={selected}
      onClick={onSelect}
      data-cursor="grow"
      className={cn(
        'flex w-full items-center gap-4 rounded-3xl border p-4 text-left transition-all duration-300',
        selected ? 'border-electric/60 bg-white/85 shadow-glow' : 'border-white/70 bg-white/55 hover:bg-white/75 hover:shadow-soft'
      )}>
      
      {icon && <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-white shadow-soft">{icon}</span>}
      <span className="min-w-0 flex-1">
        <span className="block text-sm font-semibold tracking-[-0.01em] text-ink">{title}</span>
        {description && <span className="mt-0.5 block text-xs leading-relaxed text-ink-muted">{description}</span>}
      </span>
      {right}
      <span
        className={cn(
          'flex h-5 w-5 shrink-0 items-center justify-center rounded-full border transition',
          selected ? 'border-electric bg-electric' : 'border-black/20'
        )}>
        
        {selected && <span className="h-1.5 w-1.5 rounded-full bg-white" />}
      </span>
    </button>);

}