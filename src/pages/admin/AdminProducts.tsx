import { useState } from 'react';
import { CopyIcon, PackagePlusIcon, PencilIcon, SearchIcon, Trash2Icon } from 'lucide-react';
import { AdminHeader, DataTable, StatusPill } from '../../components/admin/AdminUI';
import { MagneticButton } from '../../components/ui/Button';
import { GlassCard } from '../../components/ui/Glass';
import { Badge, Pagination, Tabs } from '../../components/ui/Primitives';
import { ConfirmDialog } from '../../components/ui/Overlay';
import { useProducts } from '../../lib/hooks';
import { del, post } from '../../lib/api';
import { useStore } from '../../contexts/StoreContext';
import { formatKES } from '../../utils/format';

const PER_PAGE = 8;

export function AdminProducts() {
  const { toast } = useStore();
  const [tab, setTab] = useState('all');
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(1);
  const [deleting, setDeleting] = useState<string | null>(null);

  const { data, refetch } = useProducts({ status: tab !== 'all' ? tab : undefined, search: query || undefined, page });

  const products = data?.items || [];
  const total = data?.total || 0;
  const pages = Math.max(1, Math.ceil(total / PER_PAGE));

  const handleDelete = async () => {
    if (!deleting) return;
    try {
      await del(`/api/products/${deleting}`);
      toast({ title: 'Product deleted', variant: 'info' });
      setDeleting(null);
      refetch();
    } catch (e: any) {
      toast({ title: 'Error', description: e.message, variant: 'error' });
    }
  };

  const handleDuplicate = async (p: any) => {
    try {
      await post(`/api/products/${p.id}/duplicate`, {});
      toast({ title: 'Product duplicated', description: `${p.name} (copy)`, variant: 'success' });
      refetch();
    } catch (e: any) {
      toast({ title: 'Error', description: e.message, variant: 'error' });
    }
  };

  return (
    <div className="space-y-4">
      <AdminHeader
        title="Products"
        subtitle={`${total} products`}
        actions={
          <>
            <MagneticButton to="/admin/products/new" size="sm">
              <PackagePlusIcon className="h-3.5 w-3.5" /> Create product
            </MagneticButton>
            <MagneticButton variant="glass" size="sm" onClick={() => toast({ title: 'Export queued', description: 'products.csv', variant: 'success' })}>
              Export CSV
            </MagneticButton>
          </>
        }
      />

      <GlassCard className="flex flex-wrap items-center gap-3 p-4">
        <div className="relative min-w-[220px] flex-1">
          <SearchIcon className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-faint" />
          <label htmlFor="product-search" className="sr-only">Search products</label>
          <input
            id="product-search"
            value={query}
            onChange={(e) => { setQuery(e.target.value); setPage(1); }}
            placeholder="Search by name, SKU or brand"
            className="h-10 w-full rounded-2xl border border-white/70 bg-white/70 pl-10 pr-4 text-sm text-ink outline-none focus:border-electric/60"
          />
        </div>
        <Tabs
          tabs={[
            { id: 'all', label: 'All' },
            { id: 'active', label: 'Active' },
            { id: 'draft', label: 'Draft' },
            { id: 'scheduled', label: 'Scheduled' },
            { id: 'archived', label: 'Archived' },
          ]}
          active={tab}
          onChange={(id) => { setTab(id); setPage(1); }}
        />
      </GlassCard>

      <DataTable
        rows={products}
        empty="No products match this filter"
        columns={[
          {
            key: 'product', label: 'Product',
            render: (p: any) => (
              <div className="flex items-center gap-3">
                <img src={p.images?.[0] || 'https://placehold.co/44x44?text=P'} alt="" className="h-11 w-11 rounded-xl object-cover" />
                <div className="min-w-0">
                  <p className="truncate font-semibold text-ink">{p.name}</p>
                  <p className="text-[11px] text-ink-faint">{p.sku} · {p.brand}</p>
                </div>
              </div>
            ),
          },
          { key: 'category', label: 'Category', render: (p: any) => <span className="text-ink-muted">{p.categories?.name || '—'}</span> },
          {
            key: 'price', label: 'Price',
            render: (p: any) => (
              <div>
                <p className="font-semibold text-ink">{formatKES(p.price)}</p>
                {p.old_price && <p className="text-[11px] text-ink-faint line-through">{formatKES(p.old_price)}</p>}
              </div>
            ),
          },
          {
            key: 'stock', label: 'Stock',
            render: (p: any) => (
              <div className="flex items-center gap-2">
                <span className="font-medium text-ink">{p.stock}</span>
                {p.stock === 0 ? <Badge tone="rose">Out</Badge> : p.stock <= 10 ? <Badge tone="amber">Low</Badge> : null}
              </div>
            ),
          },
          { key: 'status', label: 'Status', render: (p: any) => <StatusPill status={p.status} /> },
          {
            key: 'actions', label: '', align: 'right' as const,
            render: (p: any) => (
              <div className="flex justify-end gap-1">
                <button onClick={() => toast({ title: 'Opening editor', description: p.name, variant: 'info' })} aria-label={`Edit ${p.name}`} className="rounded-xl p-2 text-ink-muted transition hover:bg-white hover:text-ink">
                  <PencilIcon className="h-3.5 w-3.5" />
                </button>
                <button onClick={() => handleDuplicate(p)} aria-label={`Duplicate ${p.name}`} className="rounded-xl p-2 text-ink-muted transition hover:bg-white hover:text-ink">
                  <CopyIcon className="h-3.5 w-3.5" />
                </button>
                <button onClick={() => setDeleting(p.id)} aria-label={`Delete ${p.name}`} className="rounded-xl p-2 text-ink-faint transition hover:bg-rose-50 hover:text-rose-500">
                  <Trash2Icon className="h-3.5 w-3.5" />
                </button>
              </div>
            ),
          },
        ]}
      />

      <Pagination page={page} pages={pages} onChange={setPage} />

      <ConfirmDialog
        open={!!deleting}
        onClose={() => setDeleting(null)}
        onConfirm={handleDelete}
        title="Delete this product?"
        message="It is removed from the storefront immediately. Past orders keep their record. Consider archiving instead."
        confirmLabel="Delete product"
        destructive
      />
    </div>
  );
}
