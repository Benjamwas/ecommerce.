import React, { useState } from 'react';
import { HomeIcon, MapPinIcon, PlusIcon, Trash2Icon } from 'lucide-react';
import { GlassCard } from '../../components/ui/Glass';
import { MagneticButton } from '../../components/ui/Button';
import { Badge } from '../../components/ui/Primitives';
import { GlassModal, ConfirmDialog } from '../../components/ui/Overlay';
import { Field, Select } from '../../components/ui/Field';
import { useStore } from '../../contexts/StoreContext';

interface Address {
  id: string;
  label: string;
  line: string;
  city: string;
  phone: string;
  primary: boolean;
}

const initial: Address[] = [
{ id: 'a1', label: 'Home', line: 'Riverside Drive 14, Apt 7B', city: 'Nairobi', phone: '+254 712 004 118', primary: true },
{ id: 'a2', label: 'Office', line: 'Westlands Square, 4th floor', city: 'Nairobi', phone: '+254 733 881 220', primary: false },
{ id: 'a3', label: 'Parents', line: 'Milimani Road 22', city: 'Kisumu', phone: '+254 720 445 019', primary: false }];


export function AccountAddresses() {
  const { toast } = useStore();
  const [addresses, setAddresses] = useState(initial);
  const [adding, setAdding] = useState(false);
  const [removing, setRemoving] = useState<string | null>(null);
  const [draft, setDraft] = useState({ label: '', line: '', city: 'Nairobi', phone: '' });

  const add = () => {
    if (!draft.label || !draft.line) {
      toast({ title: 'Add a label and street', variant: 'error' });
      return;
    }
    setAddresses((prev) => [...prev, { id: Math.random().toString(36).slice(2), ...draft, primary: false }]);
    setDraft({ label: '', line: '', city: 'Nairobi', phone: '' });
    setAdding(false);
    toast({ title: 'Address saved', variant: 'success' });
  };

  return (
    <div className="space-y-4">
      <GlassCard className="flex flex-wrap items-center justify-between gap-3 p-5">
        <div>
          <h2 className="font-display text-base font-semibold tracking-[-0.02em] text-ink">Delivery addresses</h2>
          <p className="mt-0.5 text-sm text-ink-muted">{addresses.length} saved · the default is used at checkout</p>
        </div>
        <MagneticButton size="sm" onClick={() => setAdding(true)}>
          <PlusIcon className="h-3.5 w-3.5" /> Add address
        </MagneticButton>
      </GlassCard>

      <div className="grid gap-4 sm:grid-cols-2">
        {addresses.map((a) =>
        <GlassCard key={a.id} hover className="p-5">
            <div className="flex items-start justify-between gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-white shadow-soft">
                {a.primary ? <HomeIcon className="h-4 w-4 text-electric" /> : <MapPinIcon className="h-4 w-4 text-ink-muted" />}
              </span>
              <div className="flex items-center gap-2">
                {a.primary && <Badge tone="blue">Default</Badge>}
                <button
                onClick={() => setRemoving(a.id)}
                aria-label={`Delete ${a.label} address`}
                className="rounded-xl p-2 text-ink-faint transition hover:bg-rose-50 hover:text-rose-500">
                
                  <Trash2Icon className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
            <p className="mt-4 font-display text-[15px] font-semibold text-ink">{a.label}</p>
            <p className="mt-1 text-sm text-ink-muted">
              {a.line}, {a.city}
            </p>
            <p className="mt-0.5 text-xs text-ink-faint">{a.phone}</p>
            {!a.primary &&
          <button
            onClick={() => {
              setAddresses((prev) => prev.map((x) => ({ ...x, primary: x.id === a.id })));
              toast({ title: 'Default address updated', variant: 'success' });
            }}
            className="mt-4 text-xs font-semibold text-electric hover:underline">
            
                Make default
              </button>
          }
          </GlassCard>
        )}
      </div>

      <GlassModal
        open={adding}
        onClose={() => setAdding(false)}
        title="Add a delivery address"
        footer={
        <div className="flex justify-end gap-2">
            <MagneticButton variant="glass" size="sm" onClick={() => setAdding(false)}>
              Cancel
            </MagneticButton>
            <MagneticButton size="sm" onClick={add}>
              Save address
            </MagneticButton>
          </div>
        }>
        
        <div className="space-y-4">
          <Field label="Label" value={draft.label} onChange={(v) => setDraft((d) => ({ ...d, label: v }))} placeholder="Home, Office…" />
          <Field label="Street address" value={draft.line} onChange={(v) => setDraft((d) => ({ ...d, line: v }))} />
          <div className="grid gap-4 sm:grid-cols-2">
            <Select
              label="City"
              value={draft.city}
              onChange={(v) => setDraft((d) => ({ ...d, city: v }))}
              options={['Nairobi', 'Mombasa', 'Kisumu', 'Nakuru', 'Eldoret'].map((c) => ({ label: c, value: c }))} />
            
            <Field label="Phone" value={draft.phone} onChange={(v) => setDraft((d) => ({ ...d, phone: v }))} inputMode="tel" />
          </div>
        </div>
      </GlassModal>

      <ConfirmDialog
        open={!!removing}
        onClose={() => setRemoving(null)}
        onConfirm={() => {
          setAddresses((prev) => prev.filter((a) => a.id !== removing));
          toast({ title: 'Address removed', variant: 'info' });
        }}
        title="Delete this address?"
        message="It will be removed from your saved addresses. Orders already placed are unaffected."
        confirmLabel="Delete address"
        destructive />
      
    </div>);

}