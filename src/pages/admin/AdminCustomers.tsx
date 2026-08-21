import { useState } from 'react';
import { UsersIcon } from 'lucide-react';
import { AdminHeader, DataTable, StatCard } from '../../components/admin/AdminUI';
import { Badge } from '../../components/ui/Primitives';
import { GlassModal } from '../../components/ui/Overlay';
import { MagneticButton } from '../../components/ui/Button';
import { useCustomers } from '../../lib/hooks';

import { formatKES } from '../../utils/format';
import { useStore } from '../../contexts/StoreContext';

export function AdminCustomers() {
  const { toast } = useStore();
  const { data } = useCustomers();
  const customers = data?.items || [];
  const [selected, setSelected] = useState<any | null>(null);
  const spend = customers.reduce((s: number, c: any) => s + (c.spent || 0), 0);

  return (
    <div className="space-y-4">
      <AdminHeader title="Customers" subtitle={`${customers.length} accounts shown`} />

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard label="Total customers" value={String(data?.total || customers.length)} delta={8.1} icon={<UsersIcon className="h-4 w-4" />} accent="blue" />
        <StatCard label="Lifetime value shown" value={formatKES(spend)} accent="emerald" />
      </div>

      <DataTable
        rows={customers}
        columns={[
          { key: 'customer', label: 'Customer', render: (c: any) => (
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-ink text-[11px] font-semibold text-white">{c.initials}</span>
              <div>
                <p className="font-semibold text-ink">{c.name}</p>
                <p className="text-[11px] text-ink-faint">{c.email}</p>
              </div>
            </div>
          )},
          { key: 'city', label: 'City', render: (c: any) => <span className="text-ink-muted">{c.city}</span> },
          { key: 'orders_count', label: 'Orders', align: 'right' as const, render: (c: any) => <span className="font-medium text-ink">{c.orders_count}</span> },
          { key: 'spent', label: 'Lifetime spend', align: 'right' as const, render: (c: any) => <span className="font-semibold text-ink">{formatKES(c.spent)}</span> },
          { key: 'tier', label: 'Tier', render: (c: any) => <Badge tone={c.tier === 'Platinum' ? 'purple' : c.tier === 'Gold' ? 'amber' : c.tier === 'Silver' ? 'blue' : 'neutral'}>{c.tier}</Badge> },
          { key: 'actions', label: '', align: 'right' as const, render: (c: any) => (
            <button onClick={() => setSelected(c)} className="rounded-xl px-3 py-1.5 text-[12px] font-semibold text-electric transition hover:bg-electric/10">View profile</button>
          )},
        ]}
      />

      <GlassModal
        open={!!selected} onClose={() => setSelected(null)} title={selected?.name ?? ''} size="lg"
        footer={<div className="flex justify-end gap-2"><MagneticButton variant="glass" size="sm" onClick={() => toast({ title: 'Message sent', variant: 'success' })}>Message customer</MagneticButton></div>}
      >
        {selected && (
          <div className="space-y-5">
            <div className="grid gap-3 sm:grid-cols-4">
              {[{ k: 'Orders', v: `${selected.orders_count || 0}` }, { k: 'Spend', v: formatKES(selected.spent || 0) }, { k: 'Points', v: (selected.loyalty || 0).toLocaleString() }, { k: 'Joined', v: selected.joined }].map((s) => (
                <div key={s.k} className="rounded-2xl border border-white/70 bg-white/55 p-3.5">
                  <p className="text-[10px] font-semibold uppercase tracking-[0.12em] text-ink-faint">{s.k}</p>
                  <p className="mt-1 text-[13px] font-semibold text-ink">{s.v}</p>
                </div>
              ))}
            </div>
          </div>
        )}
      </GlassModal>
    </div>
  );
}
