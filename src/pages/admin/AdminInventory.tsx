import { AlertTriangleIcon, BoxesIcon, PackageCheckIcon, TruckIcon } from 'lucide-react';
import { AdminHeader, DataTable, StatCard, StatusPill } from '../../components/admin/AdminUI';
import { GlassCard } from '../../components/ui/Glass';
import { Badge, ProgressBar } from '../../components/ui/Primitives';
import { MagneticButton } from '../../components/ui/Button';
import { useInventory, useInventoryHistory, useWarehouses } from '../../lib/hooks';
import { useStore } from '../../contexts/StoreContext';

export function AdminInventory() {
  const { toast } = useStore();
  const { data: inventory } = useInventory();
  const { data: historyData } = useInventoryHistory();
  const { data: warehouses } = useWarehouses();

  const products = inventory || [];
  const history = historyData?.items || [];
  const wh = warehouses || [];

  const totalUnits = products.reduce((s: number, p: any) => s + (p.stock || 0), 0);
  const low = products.filter((p: any) => p.stock > 0 && p.stock <= 10);
  const out = products.filter((p: any) => p.stock === 0);
  const incoming = products.reduce((s: number, p: any) => s + (p.incoming || 0), 0);

  return (
    <div className="space-y-4">
      <AdminHeader
        title="Inventory"
        subtitle="Live stock across warehouses"
        actions={
          <MagneticButton variant="glass" size="sm" onClick={() => toast({ title: 'Stock export queued', description: 'inventory.xlsx', variant: 'success' })}>
            Export stock
          </MagneticButton>
        }
      />

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard label="Units in stock" value={totalUnits.toLocaleString()} icon={<BoxesIcon className="h-4 w-4" />} accent="blue" />
        <StatCard label="Low stock" value={`${low.length} products`} note="10 units or fewer" icon={<AlertTriangleIcon className="h-4 w-4" />} accent="purple" />
        <StatCard label="Out of stock" value={`${out.length} products`} icon={<PackageCheckIcon className="h-4 w-4" />} accent="cyan" />
        <StatCard label="Incoming units" value={incoming.toLocaleString()} icon={<TruckIcon className="h-4 w-4" />} accent="emerald" />
      </div>

      {wh.length > 0 && (
        <div className="grid gap-4 xl:grid-cols-3">
          {wh.map((w: any) => (
            <GlassCard key={w.id} hover className="p-5">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="text-[13px] font-semibold text-ink">{w.name}</p>
                  <p className="mt-0.5 text-[11px] text-ink-faint">{w.units.toLocaleString()} of {w.capacity.toLocaleString()} units</p>
                </div>
                <StatusPill status={w.status} />
              </div>
              <div className="mt-4">
                <ProgressBar value={w.units / w.capacity * 100} tone={w.status === 'Healthy' ? 'emerald' : 'amber'} />
              </div>
            </GlassCard>
          ))}
        </div>
      )}

      <div className="space-y-3">
        <h2 className="font-display text-base font-semibold tracking-[-0.02em] text-ink">Stock by product</h2>
        <DataTable
          rows={products}
          columns={[
            {
              key: 'product', label: 'Product',
              render: (p: any) => (
                <div className="flex items-center gap-3">
                  <img src={p.images?.[0] || 'https://placehold.co/40x40?text=P'} alt="" className="h-10 w-10 rounded-xl object-cover" />
                  <div>
                    <p className="font-semibold text-ink">{p.name}</p>
                    <p className="text-[11px] text-ink-faint">{p.sku}</p>
                  </div>
                </div>
              ),
            },
            { key: 'stock', label: 'On hand', align: 'right' as const, render: (p: any) => <span className="font-semibold text-ink">{p.stock}</span> },
            { key: 'reserved', label: 'Reserved', align: 'right' as const, render: (p: any) => <span className="text-ink-muted">{p.reserved}</span> },
            { key: 'available', label: 'Available', align: 'right' as const, render: (p: any) => <span className="font-medium text-ink">{Math.max((p.stock || 0) - (p.reserved || 0), 0)}</span> },
            { key: 'incoming', label: 'Incoming', align: 'right' as const, render: (p: any) => <span className="text-ink-muted">{p.incoming || '—'}</span> },
            { key: 'state', label: 'State', render: (p: any) => p.stock === 0 ? <Badge tone="rose">Out of stock</Badge> : p.stock <= 10 ? <Badge tone="amber">Low stock</Badge> : <Badge tone="emerald">Healthy</Badge> },
          ]}
        />
      </div>

      {history.length > 0 && (
        <div className="space-y-3">
          <h2 className="font-display text-base font-semibold tracking-[-0.02em] text-ink">Inventory history</h2>
          <DataTable
            rows={history}
            columns={[
              { key: 'date', label: 'Date', render: (h: any) => <span className="text-ink-muted">{h.date}</span> },
              { key: 'product', label: 'Product', render: (h: any) => <span className="font-medium text-ink">{h.products?.name || h.product}</span> },
              { key: 'change', label: 'Change', align: 'right' as const, render: (h: any) => <span className={h.change >= 0 ? 'font-semibold text-emerald2' : 'font-semibold text-rose-500'}>{h.change > 0 ? `+${h.change}` : h.change}</span> },
              { key: 'reason', label: 'Reason', render: (h: any) => <span className="text-ink-muted">{h.reason}</span> },
              { key: 'by_user', label: 'By', render: (h: any) => <span className="text-ink-muted">{h.by_user}</span> },
            ]}
          />
        </div>
      )}
    </div>
  );
}
