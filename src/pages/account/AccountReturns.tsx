import React, { useState } from 'react';
import { RotateCcwIcon } from 'lucide-react';
import { GlassCard } from '../../components/ui/Glass';
import { MagneticButton } from '../../components/ui/Button';
import { Badge, ProgressBar } from '../../components/ui/Primitives';
import { GlassModal } from '../../components/ui/Overlay';
import { Select, TextArea } from '../../components/ui/Field';
import { orders } from '../../data/commerce';
import { useStore } from '../../contexts/StoreContext';
import { formatKES } from '../../utils/format';

const existing = [
{ id: 'RET-2201', item: 'Form Tote', reason: 'Smaller than expected', status: 'Refund issued', progress: 100, amount: 19500, date: '28 Jul' },
{ id: 'RET-2198', item: 'Court Trainer Low', reason: 'Wrong size ordered', status: 'In transit to warehouse', progress: 55, amount: 10500, date: '2 Aug' }];


export function AccountReturns() {
  const { toast } = useStore();
  const [open, setOpen] = useState(false);
  const [order, setOrder] = useState(orders[4].id);
  const [reason, setReason] = useState('size');
  const [notes, setNotes] = useState('');

  return (
    <div className="space-y-4">
      <GlassCard className="flex flex-wrap items-center justify-between gap-3 p-5">
        <div>
          <h2 className="font-display text-base font-semibold tracking-[-0.02em] text-ink">Returns & refunds</h2>
          <p className="mt-0.5 text-sm text-ink-muted">30 days on everything · we collect from your door, free</p>
        </div>
        <MagneticButton size="sm" onClick={() => setOpen(true)}>
          <RotateCcwIcon className="h-3.5 w-3.5" /> Start a return
        </MagneticButton>
      </GlassCard>

      {existing.map((r) =>
      <GlassCard key={r.id} hover className="p-5">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <p className="font-display text-[15px] font-semibold text-ink">{r.id}</p>
              <p className="mt-0.5 text-xs text-ink-faint">
                {r.item} · {r.reason} · opened {r.date}
              </p>
            </div>
            <div className="flex items-center gap-2">
              <Badge tone={r.progress === 100 ? 'emerald' : 'blue'}>{r.status}</Badge>
              <span className="text-[15px] font-semibold text-ink">{formatKES(r.amount)}</span>
            </div>
          </div>
          <div className="mt-4">
            <ProgressBar value={r.progress} tone={r.progress === 100 ? 'emerald' : 'blue'} />
          </div>
        </GlassCard>
      )}

      <GlassModal
        open={open}
        onClose={() => setOpen(false)}
        title="Start a return"
        description="Refunds land back on your M-Pesa or card within 3 working days of collection."
        footer={
        <div className="flex justify-end gap-2">
            <MagneticButton variant="glass" size="sm" onClick={() => setOpen(false)}>
              Cancel
            </MagneticButton>
            <MagneticButton
            size="sm"
            onClick={() => {
              setOpen(false);
              toast({ title: 'Return requested', description: 'Pickup scheduled for tomorrow', variant: 'success' });
            }}>
            
              Request pickup
            </MagneticButton>
          </div>
        }>
        
        <div className="space-y-4">
          <Select label="Which order?" value={order} onChange={setOrder} options={orders.map((o) => ({ label: `${o.id} · ${o.items[0].name}`, value: o.id }))} />
          <Select
            label="Reason"
            value={reason}
            onChange={setReason}
            options={[
            { label: 'Wrong size or fit', value: 'size' },
            { label: 'Not as described', value: 'described' },
            { label: 'Arrived damaged', value: 'damaged' },
            { label: 'Changed my mind', value: 'mind' }]
            } />
          
          <TextArea label="Anything else we should know?" value={notes} onChange={setNotes} rows={3} />
        </div>
      </GlassModal>
    </div>);

}