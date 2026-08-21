import { useState } from 'react';
import { PercentIcon, PlusIcon } from 'lucide-react';
import { AdminHeader, DataTable, StatCard, StatusPill } from '../../components/admin/AdminUI';
import { MagneticButton } from '../../components/ui/Button';
import { GlassCard } from '../../components/ui/Glass';
import { ProgressBar, Tabs } from '../../components/ui/Primitives';
import { GlassModal } from '../../components/ui/Overlay';
import { Field, Select } from '../../components/ui/Field';
import { useDiscounts } from '../../lib/hooks';
import { post } from '../../lib/api';
import { useStore } from '../../contexts/StoreContext';

export function AdminDiscounts() {
  const { toast } = useStore();
  const [tab, setTab] = useState('all');
  const [creating, setCreating] = useState(false);
  const [draft, setDraft] = useState({ code: '', type: 'Percentage', value: '', limit: '', expires: '', scope: 'store' });

  const { data, refetch } = useDiscounts();
  const discounts = data?.items || [];
  const rows = tab === 'all' ? discounts : discounts.filter((d: any) => d.status === tab);
  const active = discounts.filter((d: any) => d.status === 'active');
  const redemptions = discounts.reduce((s: number, d: any) => s + (d.used || 0), 0);

  const handleCreate = async () => {
    try {
      await post('/api/discounts', {
        code: draft.code,
        type: draft.type,
        value: draft.value,
        used: 0,
        limit: Number(draft.limit) || 1000,
        expires: draft.expires || null,
        status: 'active',
        scope: draft.scope,
      });
      setCreating(false);
      toast({ title: 'Discount created', description: draft.code || 'NEWCODE', variant: 'success' });
      refetch();
    } catch (e: any) {
      toast({ title: 'Error', description: e.message, variant: 'error' });
    }
  };

  return (
    <div className="space-y-4">
      <AdminHeader
        title="Discounts"
        subtitle="Coupons, flash sales, bundles and automatic rules"
        actions={<MagneticButton size="sm" onClick={() => setCreating(true)}><PlusIcon className="h-3.5 w-3.5" /> Create discount</MagneticButton>}
      />

      <div className="grid gap-4 sm:grid-cols-3">
        <StatCard label="Active campaigns" value={`${active.length}`} icon={<PercentIcon className="h-4 w-4" />} accent="emerald" />
        <StatCard label="Total redemptions" value={redemptions.toLocaleString()} delta={22} accent="blue" />
      </div>

      <Tabs tabs={[{ id: 'all', label: 'All' }, { id: 'active', label: 'Active' }, { id: 'scheduled', label: 'Scheduled' }, { id: 'expired', label: 'Expired' }]} active={tab} onChange={setTab} className="max-w-md" />

      <DataTable
        rows={rows}
        columns={[
          { key: 'code', label: 'Code', render: (d: any) => <span className="font-display font-semibold text-ink">{d.code}</span> },
          { key: 'type', label: 'Type', render: (d: any) => <span className="text-ink-muted">{d.type}</span> },
          { key: 'value', label: 'Value', render: (d: any) => <span className="font-medium text-ink">{d.value}</span> },
          { key: 'scope', label: 'Applies to', render: (d: any) => <span className="text-ink-muted">{d.scope}</span> },
          { key: 'usage', label: 'Usage', render: (d: any) => (
            <div className="w-32">
              <p className="text-[11px] text-ink-faint">{(d.used || 0).toLocaleString()} / {(d.limit || 0).toLocaleString()}</p>
              <div className="mt-1.5"><ProgressBar value={(d.used || 0) / (d.limit || 1) * 100} tone={(d.used || 0) / (d.limit || 1) > 0.85 ? 'amber' : 'blue'} /></div>
            </div>
          )},
          { key: 'expires', label: 'Expires', render: (d: any) => <span className="text-ink-muted">{d.expires || '—'}</span> },
          { key: 'status', label: 'Status', render: (d: any) => <StatusPill status={d.status} /> },
        ]}
      />

      <GlassCard className="p-6">
        <h2 className="font-display text-base font-semibold tracking-[-0.02em] text-ink">Automatic rules</h2>
        <ul className="mt-4 space-y-3">
          {[
            { rule: 'Free standard shipping over KSh 20,000', note: 'Applies storewide' },
            { rule: 'Extra 10% when paying with M-Pesa', note: 'Stacks with product discounts' },
            { rule: 'Buy 2 Lumen serums, get 15% off', note: 'Bundle rule · Beauty category' },
          ].map((r) => (
            <li key={r.rule} className="rounded-3xl border border-white/70 bg-white/55 p-4">
              <p className="text-[13.5px] font-semibold text-ink">{r.rule}</p>
              <p className="mt-0.5 text-xs text-ink-muted">{r.note}</p>
            </li>
          ))}
        </ul>
      </GlassCard>

      <GlassModal
        open={creating} onClose={() => setCreating(false)} title="Create a discount"
        footer={
          <div className="flex justify-end gap-2">
            <MagneticButton variant="glass" size="sm" onClick={() => setCreating(false)}>Cancel</MagneticButton>
            <MagneticButton size="sm" onClick={handleCreate}>Create discount</MagneticButton>
          </div>
        }
      >
        <div className="space-y-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="Coupon code" value={draft.code} onChange={(v) => setDraft((d) => ({ ...d, code: v.toUpperCase() }))} placeholder="MPESA15" />
            <Select label="Type" value={draft.type} onChange={(v) => setDraft((d) => ({ ...d, type: v }))} options={['Percentage', 'Fixed', 'Flash sale', 'Bundle', 'Referral', 'Automatic'].map((t) => ({ label: t, value: t }))} />
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="Value" value={draft.value} onChange={(v) => setDraft((d) => ({ ...d, value: v }))} placeholder="15" />
            <Field label="Usage limit" value={draft.limit} onChange={(v) => setDraft((d) => ({ ...d, limit: v }))} inputMode="numeric" placeholder="1000" />
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="Expires on" type="date" value={draft.expires} onChange={(v) => setDraft((d) => ({ ...d, expires: v }))} />
            <Select label="Applies to" value={draft.scope} onChange={(v) => setDraft((d) => ({ ...d, scope: v }))} options={[{ label: 'Whole store', value: 'store' }, { label: 'Selected categories', value: 'categories' }, { label: 'Selected products', value: 'products' }]} />
          </div>
        </div>
      </GlassModal>
    </div>
  );
}
