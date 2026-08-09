import React, { useMemo, useState } from 'react';
import { FileTextIcon, PrinterIcon, SearchIcon, TruckIcon } from 'lucide-react';
import { AdminHeader, DataTable, StatCard, StatusPill } from '../../components/admin/AdminUI';
import { GlassCard } from '../../components/ui/Glass';
import { MagneticButton } from '../../components/ui/Button';
import { Tabs } from '../../components/ui/Primitives';
import { GlassModal, ConfirmDialog } from '../../components/ui/Overlay';
import { Select } from '../../components/ui/Field';
import { orders } from '../../data/commerce';
import { Order, OrderStage } from '../../types';
import { formatKES } from '../../utils/format';
import { useStore } from '../../contexts/StoreContext';

const stages: OrderStage[] = ['Order Received', 'Payment Confirmed', 'Processing', 'Packed', 'Shipped', 'Out for Delivery', 'Delivered'];

export function AdminOrders() {
  const { toast } = useStore();
  const [tab, setTab] = useState('all');
  const [query, setQuery] = useState('');
  const [selected, setSelected] = useState<Order | null>(null);
  const [stage, setStage] = useState<OrderStage>('Processing');
  const [cancelling, setCancelling] = useState<Order | null>(null);

  const rows = useMemo(() => {
    let list = orders;
    if (tab === 'open') list = list.filter((o) => o.stage !== 'Delivered');
    if (tab === 'unpaid') list = list.filter((o) => o.paymentStatus !== 'paid');
    if (tab === 'delivered') list = list.filter((o) => o.stage === 'Delivered');
    if (query) list = list.filter((o) => `${o.id} ${o.customer} ${o.tracking}`.toLowerCase().includes(query.toLowerCase()));
    return list;
  }, [tab, query]);

  const revenue = orders.reduce((s, o) => s + o.total, 0);

  return (
    <div className="space-y-4">
      <AdminHeader
        title="Orders"
        subtitle="184 orders placed today · 12 awaiting action"
        actions={
        <MagneticButton variant="glass" size="sm" onClick={() => toast({ title: 'Export queued', description: 'orders.csv', variant: 'success' })}>
            Export orders
          </MagneticButton>
        } />
      

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard label="Order value (7 days)" value={formatKES(revenue)} delta={11} accent="emerald" />
        <StatCard label="Awaiting payment" value="3" note="1 bank transfer, 2 M-Pesa retries" accent="purple" />
        <StatCard label="Ready to ship" value="8" note="Labels not yet generated" accent="blue" />
        <StatCard label="Returns open" value="2" note="1 awaiting collection" accent="cyan" />
      </div>

      <GlassCard className="flex flex-wrap items-center gap-3 p-4">
        <div className="relative min-w-[220px] flex-1">
          <SearchIcon className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-faint" />
          <label htmlFor="order-search" className="sr-only">
            Search orders
          </label>
          <input
            id="order-search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search order, customer or tracking number"
            className="h-10 w-full rounded-2xl border border-white/70 bg-white/70 pl-10 pr-4 text-sm text-ink outline-none focus:border-electric/60" />
          
        </div>
        <Tabs
          tabs={[
          { id: 'all', label: 'All' },
          { id: 'open', label: 'In progress' },
          { id: 'unpaid', label: 'Unpaid' },
          { id: 'delivered', label: 'Delivered' }]
          }
          active={tab}
          onChange={setTab} />
        
      </GlassCard>

      <DataTable
        rows={rows}
        empty="No orders match this view"
        columns={[
        { key: 'id', label: 'Order', render: (o) => <span className="font-semibold text-ink">{o.id}</span> },
        {
          key: 'customer',
          label: 'Customer',
          render: (o) =>
          <div>
                <p className="font-medium text-ink">{o.customer}</p>
                <p className="text-[11px] text-ink-faint">{o.address}</p>
              </div>

        },
        { key: 'date', label: 'Placed', render: (o) => <span className="text-ink-muted">{o.date}</span> },
        { key: 'stage', label: 'Fulfilment', render: (o) => <StatusPill status={o.stage} /> },
        {
          key: 'payment',
          label: 'Payment',
          render: (o) =>
          <div className="flex items-center gap-2">
                <span className="text-ink-muted">{o.payment}</span>
                <StatusPill status={o.paymentStatus} />
              </div>

        },
        { key: 'total', label: 'Total', align: 'right', render: (o) => <span className="font-semibold text-ink">{formatKES(o.total)}</span> },
        {
          key: 'actions',
          label: '',
          align: 'right',
          render: (o) =>
          <button
            onClick={() => {
              setSelected(o);
              setStage(o.stage);
            }}
            className="rounded-xl px-3 py-1.5 text-[12px] font-semibold text-electric transition hover:bg-electric/10">
            
                Manage
              </button>

        }]
        } />
      

      <GlassModal
        open={!!selected}
        onClose={() => setSelected(null)}
        title={selected ? `Order ${selected.id}` : ''}
        description={selected ? `${selected.customer} · ${selected.email}` : undefined}
        size="lg"
        footer={
        <div className="flex flex-wrap justify-between gap-2">
            <MagneticButton variant="danger" size="sm" onClick={() => setCancelling(selected)}>
              Cancel order
            </MagneticButton>
            <div className="flex flex-wrap gap-2">
              <MagneticButton variant="glass" size="sm" onClick={() => toast({ title: 'Refund initiated', description: 'Funds return in 1–3 days', variant: 'info' })}>
                Refund
              </MagneticButton>
              <MagneticButton
              size="sm"
              onClick={() => {
                toast({ title: 'Order updated', description: `Status set to ${stage}`, variant: 'success' });
                setSelected(null);
              }}>
              
                Save changes
              </MagneticButton>
            </div>
          </div>
        }>
        
        {selected &&
        <div className="space-y-5">
            <div className="grid gap-4 sm:grid-cols-2">
              <Select label="Fulfilment status" value={stage} onChange={(v) => setStage(v as OrderStage)} options={stages.map((s) => ({ label: s, value: s }))} />
              <Select
              label="Assign tracking number"
              value={selected.tracking}
              onChange={() => undefined}
              options={[{ label: selected.tracking, value: selected.tracking }, { label: 'Generate new · AX7742KE', value: 'new' }]} />
            
            </div>

            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-ink-faint">Items</p>
              <ul className="mt-3 space-y-2">
                {selected.items.map((item) =>
              <li key={item.name} className="flex items-center gap-3 rounded-2xl border border-white/70 bg-white/55 p-3">
                    <img src={item.image} alt="" className="h-11 w-11 rounded-xl object-cover" />
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-[13px] font-semibold text-ink">{item.name}</p>
                      <p className="text-[11px] text-ink-faint">Qty {item.qty}</p>
                    </div>
                    <span className="text-[13px] font-semibold text-ink">{formatKES(item.price * item.qty)}</span>
                  </li>
              )}
              </ul>
            </div>

            <div className="flex flex-wrap gap-2">
              <MagneticButton variant="glass" size="sm" onClick={() => toast({ title: 'Invoice sent to printer', variant: 'success' })}>
                <PrinterIcon className="h-3.5 w-3.5" /> Print invoice
              </MagneticButton>
              <MagneticButton variant="glass" size="sm" onClick={() => toast({ title: 'Shipping label generated', description: 'label-AX7742KE.pdf', variant: 'success' })}>
                <TruckIcon className="h-3.5 w-3.5" /> Shipping label
              </MagneticButton>
              <MagneticButton variant="glass" size="sm" onClick={() => toast({ title: 'Payment history opened', variant: 'info' })}>
                <FileTextIcon className="h-3.5 w-3.5" /> Payment history
              </MagneticButton>
            </div>
          </div>
        }
      </GlassModal>

      <ConfirmDialog
        open={!!cancelling}
        onClose={() => setCancelling(null)}
        onConfirm={() => {
          toast({ title: 'Order cancelled', description: cancelling?.id, variant: 'info' });
          setSelected(null);
        }}
        title="Cancel this order?"
        message="The customer is notified and any captured payment is refunded automatically."
        confirmLabel="Cancel order"
        destructive />
      
    </div>);

}