import React from 'react';
import { AlertTriangleIcon, BoxesIcon, PackageCheckIcon, TruckIcon } from 'lucide-react';
import { AdminHeader, DataTable, StatCard, StatusPill } from '../../components/admin/AdminUI';
import { GlassCard } from '../../components/ui/Glass';
import { Badge, ProgressBar } from '../../components/ui/Primitives';
import { MagneticButton } from '../../components/ui/Button';
import { products } from '../../data/products';
import { inventoryHistory, warehouses } from '../../data/analytics';
import { useStore } from '../../contexts/StoreContext';

export function AdminInventory() {
  const { toast } = useStore();
  const totalUnits = products.reduce((s, p) => s + p.stock, 0);
  const low = products.filter((p) => p.stock > 0 && p.stock <= 10);
  const out = products.filter((p) => p.stock === 0);
  const incoming = products.reduce((s, p) => s + p.incoming, 0);

  return (
    <div className="space-y-4">
      <AdminHeader
        title="Inventory"
        subtitle="Live stock across three warehouses, updated every 30 seconds"
        actions={
        <MagneticButton variant="glass" size="sm" onClick={() => toast({ title: 'Stock export queued', description: 'inventory.xlsx', variant: 'success' })}>
            Export stock
          </MagneticButton>
        } />
      

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard label="Units in stock" value={totalUnits.toLocaleString()} icon={<BoxesIcon className="h-4 w-4" />} accent="blue" />
        <StatCard label="Low stock" value={`${low.length} products`} note="10 units or fewer" icon={<AlertTriangleIcon className="h-4 w-4" />} accent="purple" />
        <StatCard label="Out of stock" value={`${out.length} products`} note="Restock in progress" icon={<PackageCheckIcon className="h-4 w-4" />} accent="cyan" />
        <StatCard label="Incoming units" value={incoming.toLocaleString()} note="4 purchase orders open" icon={<TruckIcon className="h-4 w-4" />} accent="emerald" />
      </div>

      <div className="grid gap-4 xl:grid-cols-3">
        {warehouses.map((w) =>
        <GlassCard key={w.name} hover className="p-5">
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-[13px] font-semibold text-ink">{w.name}</p>
                <p className="mt-0.5 text-[11px] text-ink-faint">
                  {w.units.toLocaleString()} of {w.capacity.toLocaleString()} units
                </p>
              </div>
              <StatusPill status={w.status} />
            </div>
            <div className="mt-4">
              <ProgressBar value={w.units / w.capacity * 100} tone={w.status === 'Healthy' ? 'emerald' : 'amber'} />
            </div>
          </GlassCard>
        )}
      </div>

      <div className="space-y-3">
        <h2 className="font-display text-base font-semibold tracking-[-0.02em] text-ink">Stock by product</h2>
        <DataTable
          rows={products}
          columns={[
          {
            key: 'product',
            label: 'Product',
            render: (p) =>
            <div className="flex items-center gap-3">
                  <img src={p.images[0]} alt="" className="h-10 w-10 rounded-xl object-cover" />
                  <div>
                    <p className="font-semibold text-ink">{p.name}</p>
                    <p className="text-[11px] text-ink-faint">{p.sku}</p>
                  </div>
                </div>

          },
          { key: 'stock', label: 'On hand', align: 'right', render: (p) => <span className="font-semibold text-ink">{p.stock}</span> },
          { key: 'reserved', label: 'Reserved', align: 'right', render: (p) => <span className="text-ink-muted">{p.reserved}</span> },
          {
            key: 'available',
            label: 'Available',
            align: 'right',
            render: (p) => <span className="font-medium text-ink">{Math.max(p.stock - p.reserved, 0)}</span>
          },
          { key: 'incoming', label: 'Incoming', align: 'right', render: (p) => <span className="text-ink-muted">{p.incoming || '—'}</span> },
          {
            key: 'state',
            label: 'State',
            render: (p) =>
            p.stock === 0 ? <Badge tone="rose">Out of stock</Badge> : p.stock <= 10 ? <Badge tone="amber">Low stock</Badge> : <Badge tone="emerald">Healthy</Badge>
          }]
          } />
        
      </div>

      <div className="space-y-3">
        <h2 className="font-display text-base font-semibold tracking-[-0.02em] text-ink">Inventory history</h2>
        <DataTable
          rows={inventoryHistory}
          columns={[
          { key: 'date', label: 'Date', render: (h) => <span className="text-ink-muted">{h.date}</span> },
          { key: 'product', label: 'Product', render: (h) => <span className="font-medium text-ink">{h.product}</span> },
          {
            key: 'change',
            label: 'Change',
            align: 'right',
            render: (h) =>
            <span className={h.change >= 0 ? 'font-semibold text-emerald2' : 'font-semibold text-rose-500'}>
                  {h.change > 0 ? `+${h.change}` : h.change}
                </span>

          },
          { key: 'reason', label: 'Reason', render: (h) => <span className="text-ink-muted">{h.reason}</span> },
          { key: 'by', label: 'By', render: (h) => <span className="text-ink-muted">{h.by}</span> }]
          } />
        
      </div>
    </div>);

}