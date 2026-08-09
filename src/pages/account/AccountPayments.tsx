import React, { useState } from 'react';
import { CreditCardIcon, PlusIcon, SmartphoneIcon, Trash2Icon } from 'lucide-react';
import { GlassCard } from '../../components/ui/Glass';
import { MagneticButton } from '../../components/ui/Button';
import { Badge } from '../../components/ui/Primitives';
import { ConfirmDialog } from '../../components/ui/Overlay';
import { useStore } from '../../contexts/StoreContext';
import { orders } from '../../data/commerce';
import { formatKES } from '../../utils/format';

const methods = [
{ id: 'm1', kind: 'mpesa' as const, label: 'M-Pesa · +254 712 004 118', note: 'Default · instant confirmation', primary: true },
{ id: 'm2', kind: 'card' as const, label: 'Visa ending 4242', note: 'Expires 09/28 · Equity Bank', primary: false },
{ id: 'm3', kind: 'card' as const, label: 'Mastercard ending 8810', note: 'Expires 02/27 · KCB', primary: false }];


export function AccountPayments() {
  const { toast } = useStore();
  const [removing, setRemoving] = useState<string | null>(null);

  return (
    <div className="space-y-4">
      <GlassCard className="flex flex-wrap items-center justify-between gap-3 p-5">
        <div>
          <h2 className="font-display text-base font-semibold tracking-[-0.02em] text-ink">Payment methods</h2>
          <p className="mt-0.5 text-sm text-ink-muted">M-Pesa is set as your default checkout method</p>
        </div>
        <MagneticButton size="sm" onClick={() => toast({ title: 'Add a card', description: 'Secure card form opens at checkout', variant: 'info' })}>
          <PlusIcon className="h-3.5 w-3.5" /> Add method
        </MagneticButton>
      </GlassCard>

      <div className="grid gap-4 sm:grid-cols-2">
        {methods.map((m) =>
        <GlassCard key={m.id} hover className="flex items-start gap-4 p-5">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-white shadow-soft">
              {m.kind === 'mpesa' ? <SmartphoneIcon className="h-4 w-4 text-emerald2" /> : <CreditCardIcon className="h-4 w-4 text-electric" />}
            </span>
            <div className="min-w-0 flex-1">
              <p className="text-[14px] font-semibold text-ink">{m.label}</p>
              <p className="mt-0.5 text-xs text-ink-muted">{m.note}</p>
              {m.primary &&
            <span className="mt-2 inline-block">
                  <Badge tone="emerald">Default</Badge>
                </span>
            }
            </div>
            <button
            onClick={() => setRemoving(m.id)}
            aria-label={`Remove ${m.label}`}
            className="rounded-xl p-2 text-ink-faint transition hover:bg-rose-50 hover:text-rose-500">
            
              <Trash2Icon className="h-3.5 w-3.5" />
            </button>
          </GlassCard>
        )}
      </div>

      <GlassCard className="p-6">
        <h2 className="font-display text-base font-semibold tracking-[-0.02em] text-ink">Payment history</h2>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[520px] text-left text-sm">
            <thead>
              <tr className="text-[10px] uppercase tracking-[0.12em] text-ink-faint">
                <th className="pb-3 font-semibold">Order</th>
                <th className="pb-3 font-semibold">Date</th>
                <th className="pb-3 font-semibold">Method</th>
                <th className="pb-3 font-semibold">Status</th>
                <th className="pb-3 text-right font-semibold">Amount</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-black/5">
              {orders.map((o) =>
              <tr key={o.id}>
                  <td className="py-3 font-medium text-ink">{o.id}</td>
                  <td className="py-3 text-ink-muted">{o.date}</td>
                  <td className="py-3 text-ink-muted">{o.payment}</td>
                  <td className="py-3">
                    <Badge tone={o.paymentStatus === 'paid' ? 'emerald' : o.paymentStatus === 'failed' ? 'rose' : 'amber'}>{o.paymentStatus}</Badge>
                  </td>
                  <td className="py-3 text-right font-semibold text-ink">{formatKES(o.total)}</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </GlassCard>

      <ConfirmDialog
        open={!!removing}
        onClose={() => setRemoving(null)}
        onConfirm={() => toast({ title: 'Payment method removed', variant: 'info' })}
        title="Remove this payment method?"
        message="You can add it again at any time during checkout."
        confirmLabel="Remove"
        destructive />
      
    </div>);

}