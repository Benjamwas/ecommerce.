import React, { useState } from 'react';
import { HeartIcon, MessageSquareIcon, StarIcon, UsersIcon } from 'lucide-react';
import { AdminHeader, DataTable, StatCard } from '../../components/admin/AdminUI';
import { GlassCard } from '../../components/ui/Glass';
import { Badge } from '../../components/ui/Primitives';
import { GlassModal } from '../../components/ui/Overlay';
import { MagneticButton } from '../../components/ui/Button';
import { customers, orders, reviews } from '../../data/commerce';
import { Customer } from '../../types';
import { formatKES } from '../../utils/format';
import { useStore } from '../../contexts/StoreContext';

export function AdminCustomers() {
  const { toast } = useStore();
  const [selected, setSelected] = useState<Customer | null>(null);
  const spend = customers.reduce((s, c) => s + c.spent, 0);

  return (
    <div className="space-y-4">
      <AdminHeader title="Customers" subtitle={`${customers.length} accounts shown · 14,208 total`} />

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard label="Total customers" value="14,208" delta={8.1} icon={<UsersIcon className="h-4 w-4" />} accent="blue" />
        <StatCard label="Lifetime value shown" value={formatKES(spend)} accent="emerald" />
        <StatCard label="Repeat purchase rate" value="48%" delta={3.2} accent="purple" />
        <StatCard label="Open support tickets" value="6" note="2 awaiting customer reply" icon={<MessageSquareIcon className="h-4 w-4" />} accent="cyan" />
      </div>

      <DataTable
        rows={customers}
        columns={[
        {
          key: 'customer',
          label: 'Customer',
          render: (c) =>
          <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-ink text-[11px] font-semibold text-white">{c.initials}</span>
                <div>
                  <p className="font-semibold text-ink">{c.name}</p>
                  <p className="text-[11px] text-ink-faint">{c.email}</p>
                </div>
              </div>

        },
        { key: 'city', label: 'City', render: (c) => <span className="text-ink-muted">{c.city}</span> },
        { key: 'orders', label: 'Orders', align: 'right', render: (c) => <span className="font-medium text-ink">{c.orders}</span> },
        { key: 'spent', label: 'Lifetime spend', align: 'right', render: (c) => <span className="font-semibold text-ink">{formatKES(c.spent)}</span> },
        { key: 'loyalty', label: 'Points', align: 'right', render: (c) => <span className="text-ink-muted">{c.loyalty.toLocaleString()}</span> },
        {
          key: 'tier',
          label: 'Tier',
          render: (c) => <Badge tone={c.tier === 'Platinum' ? 'purple' : c.tier === 'Gold' ? 'amber' : c.tier === 'Silver' ? 'blue' : 'neutral'}>{c.tier}</Badge>
        },
        {
          key: 'actions',
          label: '',
          align: 'right',
          render: (c) =>
          <button onClick={() => setSelected(c)} className="rounded-xl px-3 py-1.5 text-[12px] font-semibold text-electric transition hover:bg-electric/10">
                View profile
              </button>

        }]
        } />
      

      <GlassModal
        open={!!selected}
        onClose={() => setSelected(null)}
        title={selected?.name ?? ''}
        description={selected ? `${selected.email} · ${selected.phone}` : undefined}
        size="lg"
        footer={
        <div className="flex justify-end gap-2">
            <MagneticButton variant="glass" size="sm" onClick={() => toast({ title: 'Message sent', description: 'Support thread opened', variant: 'success' })}>
              Message customer
            </MagneticButton>
            <MagneticButton size="sm" onClick={() => toast({ title: 'Loyalty credit added', description: 'KSh 500 credited', variant: 'success' })}>
              Add credit
            </MagneticButton>
          </div>
        }>
        
        {selected &&
        <div className="space-y-5">
            <div className="grid gap-3 sm:grid-cols-4">
              {[
            { k: 'Orders', v: `${selected.orders}` },
            { k: 'Spend', v: formatKES(selected.spent) },
            { k: 'Points', v: selected.loyalty.toLocaleString() },
            { k: 'Joined', v: selected.joined }].
            map((s) =>
            <div key={s.k} className="rounded-2xl border border-white/70 bg-white/55 p-3.5">
                  <p className="text-[10px] font-semibold uppercase tracking-[0.12em] text-ink-faint">{s.k}</p>
                  <p className="mt-1 text-[13px] font-semibold text-ink">{s.v}</p>
                </div>
            )}
            </div>

            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-ink-faint">Purchase history</p>
              <ul className="mt-3 divide-y divide-black/5">
                {orders.
              filter((o) => o.customer === selected.name).
              map((o) =>
              <li key={o.id} className="flex items-center justify-between gap-3 py-3">
                      <div>
                        <p className="text-[13px] font-semibold text-ink">{o.id}</p>
                        <p className="text-[11px] text-ink-faint">
                          {o.date} · {o.payment}
                        </p>
                      </div>
                      <span className="text-[13px] font-semibold text-ink">{formatKES(o.total)}</span>
                    </li>
              )}
              </ul>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <GlassCard className="p-4">
                <p className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.12em] text-ink-faint">
                  <HeartIcon className="h-3.5 w-3.5" /> Wishlist
                </p>
                <p className="mt-2 text-sm text-ink-muted">Aurora Pro Titanium, Atlas Tech Bomber</p>
              </GlassCard>
              <GlassCard className="p-4">
                <p className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.12em] text-ink-faint">
                  <StarIcon className="h-3.5 w-3.5" /> Reviews written
                </p>
                <p className="mt-2 text-sm text-ink-muted">
                  {reviews.filter((r) => r.author === selected.name).length} reviews · average 5.0
                </p>
              </GlassCard>
            </div>
          </div>
        }
      </GlassModal>
    </div>);

}