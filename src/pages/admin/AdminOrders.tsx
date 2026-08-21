import { useState } from 'react';
import { SearchIcon } from 'lucide-react';
import { AdminHeader, DataTable, StatCard, StatusPill } from '../../components/admin/AdminUI';
import { GlassCard } from '../../components/ui/Glass';
import { MagneticButton } from '../../components/ui/Button';
import { Tabs } from '../../components/ui/Primitives';
import { GlassModal, ConfirmDialog } from '../../components/ui/Overlay';
import { Select } from '../../components/ui/Field';
import { useOrders } from '../../lib/hooks';
import { put } from '../../lib/api';
import { OrderStage } from '../../types';
import { formatKES } from '../../utils/format';
import { useStore } from '../../contexts/StoreContext';

const stages: OrderStage[] = ['Order Received', 'Payment Confirmed', 'Processing', 'Packed', 'Shipped', 'Out for Delivery', 'Delivered'];

export function AdminOrders() {
  const { toast } = useStore();
  const [tab, setTab] = useState('all');
  const [query, setQuery] = useState('');
  const [selected, setSelected] = useState<any | null>(null);
  const [stage, setStage] = useState<OrderStage>('Processing');
  const [cancelling, setCancelling] = useState<any | null>(null);

  const { data, refetch } = useOrders({ status: tab !== 'all' ? tab : undefined, search: query || undefined });
  const rows = data?.items || [];

  const handleUpdateStage = async () => {
    if (!selected) return;
    try {
      await put(`/api/orders/${selected.id}`, { stage });
      toast({ title: 'Order updated', description: `Status set to ${stage}`, variant: 'success' });
      setSelected(null);
      refetch();
    } catch (e: any) {
      toast({ title: 'Error', description: e.message, variant: 'error' });
    }
  };

  const handleCancel = async () => {
    if (!cancelling) return;
    try {
      await put(`/api/orders/${cancelling.id}/cancel`, {});
      toast({ title: 'Order cancelled', description: cancelling.id, variant: 'info' });
      setSelected(null);
      setCancelling(null);
      refetch();
    } catch (e: any) {
      toast({ title: 'Error', description: e.message, variant: 'error' });
    }
  };

  return (
    <div className="space-y-4">
      <AdminHeader
        title="Orders"
        subtitle="Manage customer orders"
        actions={
          <MagneticButton variant="glass" size="sm" onClick={() => toast({ title: 'Export queued', description: 'orders.csv', variant: 'success' })}>
            Export orders
          </MagneticButton>
        }
      />

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard label="Total orders" value={String(data?.total || 0)} accent="emerald" />
      </div>

      <GlassCard className="flex flex-wrap items-center gap-3 p-4">
        <div className="relative min-w-[220px] flex-1">
          <SearchIcon className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-faint" />
          <label htmlFor="order-search" className="sr-only">Search orders</label>
          <input id="order-search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search order, customer or tracking number"
            className="h-10 w-full rounded-2xl border border-white/70 bg-white/70 pl-10 pr-4 text-sm text-ink outline-none focus:border-electric/60" />
        </div>
        <Tabs tabs={[{ id: 'all', label: 'All' }, { id: 'open', label: 'In progress' }, { id: 'unpaid', label: 'Unpaid' }, { id: 'delivered', label: 'Delivered' }]} active={tab} onChange={setTab} />
      </GlassCard>

      <DataTable
        rows={rows}
        empty="No orders match this view"
        columns={[
          { key: 'id', label: 'Order', render: (o: any) => <span className="font-semibold text-ink">{o.id}</span> },
          { key: 'customer', label: 'Customer', render: (o: any) => <span className="text-ink-muted">{o.customers?.name || '—'}</span> },
          { key: 'date', label: 'Placed', render: (o: any) => <span className="text-ink-muted">{o.date}</span> },
          { key: 'stage', label: 'Fulfilment', render: (o: any) => <StatusPill status={o.stage} /> },
          { key: 'total', label: 'Total', align: 'right' as const, render: (o: any) => <span className="font-semibold text-ink">{formatKES(o.total)}</span> },
          { key: 'actions', label: '', align: 'right' as const, render: (o: any) => (
            <button onClick={() => { setSelected(o); setStage(o.stage); }} className="rounded-xl px-3 py-1.5 text-[12px] font-semibold text-electric transition hover:bg-electric/10">Manage</button>
          )},
        ]}
      />

      <GlassModal
        open={!!selected} onClose={() => setSelected(null)} title={selected ? `Order ${selected.id}` : ''} size="lg"
        footer={
          <div className="flex flex-wrap justify-between gap-2">
            <MagneticButton variant="danger" size="sm" onClick={() => setCancelling(selected)}>Cancel order</MagneticButton>
            <div className="flex flex-wrap gap-2">
              <MagneticButton size="sm" onClick={handleUpdateStage}>Save changes</MagneticButton>
            </div>
          </div>
        }
      >
        {selected && (
          <div className="space-y-5">
            <div className="grid gap-4 sm:grid-cols-2">
              <Select label="Fulfilment status" value={stage} onChange={(v) => setStage(v as OrderStage)} options={stages.map((s) => ({ label: s, value: s }))} />
            </div>
            {selected.order_items && (
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-ink-faint">Items</p>
                <ul className="mt-3 space-y-2">
                  {selected.order_items.map((item: any) => (
                    <li key={item.id} className="flex items-center gap-3 rounded-2xl border border-white/70 bg-white/55 p-3">
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-[13px] font-semibold text-ink">{item.name}</p>
                        <p className="text-[11px] text-ink-faint">Qty {item.qty}</p>
                      </div>
                      <span className="text-[13px] font-semibold text-ink">{formatKES(item.price * item.qty)}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        )}
      </GlassModal>

      <ConfirmDialog open={!!cancelling} onClose={() => setCancelling(null)} onConfirm={handleCancel} title="Cancel this order?" message="The customer is notified and any captured payment is refunded automatically." confirmLabel="Cancel order" destructive />
    </div>
  );
}
