import React from 'react';
import { motion } from 'framer-motion';
import { ArrowDownRightIcon, ArrowUpRightIcon } from 'lucide-react';
import { GlassCard } from '../ui/Glass';
import { Badge } from '../ui/Primitives';
import { cn } from '../../utils/format';

export function AdminHeader({
  title,
  subtitle,
  actions




}: {title: string;subtitle?: string;actions?: React.ReactNode;}) {
  return (
    <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
      <div>
        <h1 className="font-display text-2xl font-semibold tracking-[-0.03em] text-ink sm:text-[2rem]">{title}</h1>
        {subtitle && <p className="mt-1.5 text-sm text-ink-muted">{subtitle}</p>}
      </div>
      {actions && <div className="flex flex-wrap gap-2">{actions}</div>}
    </div>);

}

export function StatCard({
  label,
  value,
  delta,
  note,
  icon,
  accent = 'blue'







}: {label: string;value: string;delta?: number;note?: string;icon?: React.ReactNode;accent?: 'blue' | 'purple' | 'cyan' | 'emerald';}) {
  const ring = {
    blue: 'bg-electric/10 text-electric',
    purple: 'bg-grape/10 text-grape',
    cyan: 'bg-aqua/12 text-[#0e7f96]',
    emerald: 'bg-emerald2/10 text-emerald2'
  }[accent];

  return (
    <GlassCard hover className="p-5">
      <div className="flex items-start justify-between gap-3">
        {icon && <span className={cn('flex h-10 w-10 items-center justify-center rounded-2xl', ring)}>{icon}</span>}
        {delta !== undefined &&
        <span
          className={cn(
            'inline-flex items-center gap-0.5 rounded-full px-2 py-0.5 text-[11px] font-semibold',
            delta >= 0 ? 'bg-emerald2/12 text-[#07845c]' : 'bg-rose-500/12 text-rose-600'
          )}>
          
            {delta >= 0 ? <ArrowUpRightIcon className="h-3 w-3" /> : <ArrowDownRightIcon className="h-3 w-3" />}
            {Math.abs(delta)}%
          </span>
        }
      </div>
      <p className="mt-4 text-[10px] font-semibold uppercase tracking-[0.13em] text-ink-faint">{label}</p>
      <motion.p
        initial={{ opacity: 0, y: 8 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="mt-1 font-display text-[1.6rem] font-semibold tracking-[-0.03em] text-ink">
        
        {value}
      </motion.p>
      {note && <p className="mt-1 text-[11px] text-ink-faint">{note}</p>}
    </GlassCard>);

}

export function DataTable<T extends {id: string;}>({
  columns,
  rows,
  empty = 'Nothing to show yet'




}: {columns: {key: string;label: string;align?: 'left' | 'right' | 'center';render: (row: T) => React.ReactNode;}[];rows: T[];empty?: string;}) {
  return (
    <GlassCard className="overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full min-w-[720px] text-left text-sm">
          <thead>
            <tr className="border-b border-white/60">
              {columns.map((c) =>
              <th
                key={c.key}
                scope="col"
                className={cn(
                  'whitespace-nowrap px-5 py-3.5 text-[10px] font-semibold uppercase tracking-[0.12em] text-ink-faint',
                  c.align === 'right' && 'text-right',
                  c.align === 'center' && 'text-center'
                )}>
                
                  {c.label}
                </th>
              )}
            </tr>
          </thead>
          <tbody className="divide-y divide-black/[0.04]">
            {rows.length === 0 &&
            <tr>
                <td colSpan={columns.length} className="px-5 py-12 text-center text-sm text-ink-muted">
                  {empty}
                </td>
              </tr>
            }
            {rows.map((row, i) =>
            <motion.tr
              key={row.id}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: Math.min(i * 0.03, 0.3) }}
              className="transition-colors hover:bg-white/55">
              
                {columns.map((c) =>
              <td
                key={c.key}
                className={cn(
                  'px-5 py-4 align-middle',
                  c.align === 'right' && 'text-right',
                  c.align === 'center' && 'text-center'
                )}>
                
                    {c.render(row)}
                  </td>
              )}
              </motion.tr>
            )}
          </tbody>
        </table>
      </div>
    </GlassCard>);

}

export function StatusPill({ status }: {status: string;}) {
  const map: Record<string, 'emerald' | 'blue' | 'amber' | 'rose' | 'purple' | 'neutral'> = {
    active: 'emerald',
    paid: 'emerald',
    approved: 'emerald',
    Delivered: 'emerald',
    Healthy: 'emerald',
    Compressed: 'emerald',
    draft: 'neutral',
    archived: 'neutral',
    scheduled: 'purple',
    Processing: 'blue',
    Shipped: 'blue',
    Packed: 'blue',
    'Out for Delivery': 'blue',
    'Order Received': 'amber',
    pending: 'amber',
    Understocked: 'amber',
    Processing_media: 'amber',
    failed: 'rose',
    rejected: 'rose',
    refunded: 'rose',
    expired: 'rose'
  };
  return <Badge tone={map[status] ?? 'neutral'}>{status}</Badge>;
}