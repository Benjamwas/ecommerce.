import React, { useMemo, useState } from 'react';
import {
  ArchiveIcon,
  CopyIcon,
  PackagePlusIcon,
  PencilIcon,
  SearchIcon,
  Trash2Icon } from
'lucide-react';
import { AdminHeader, DataTable, StatusPill } from '../../components/admin/AdminUI';
import { MagneticButton } from '../../components/ui/Button';
import { GlassCard } from '../../components/ui/Glass';
import { Badge, Pagination, Tabs } from '../../components/ui/Primitives';
import { ConfirmDialog } from '../../components/ui/Overlay';
import { products } from '../../data/products';
import { useStore } from '../../contexts/StoreContext';
import { formatKES } from '../../utils/format';

const PER_PAGE = 8;

export function AdminProducts() {
  const { toast } = useStore();
  const [tab, setTab] = useState('all');
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(1);
  const [deleting, setDeleting] = useState<string | null>(null);

  const rows = useMemo(() => {
    let list = products;
    if (tab !== 'all') list = list.filter((p) => p.status === tab);
    if (query) list = list.filter((p) => `${p.name} ${p.sku} ${p.brand}`.toLowerCase().includes(query.toLowerCase()));
    return list;
  }, [tab, query]);

  const pages = Math.max(1, Math.ceil(rows.length / PER_PAGE));
  const visible = rows.slice((page - 1) * PER_PAGE, page * PER_PAGE);

  return (
    <div className="space-y-4">
      <AdminHeader
        title="Products"
        subtitle={`${products.length} products across 8 categories`}
        actions={
        <>
            <MagneticButton to="/admin/products/new" size="sm">
              <PackagePlusIcon className="h-3.5 w-3.5" /> Create product
            </MagneticButton>
            <MagneticButton variant="glass" size="sm" onClick={() => toast({ title: 'Export queued', description: 'products.csv', variant: 'success' })}>
              Export CSV
            </MagneticButton>
          </>
        } />
      

      <GlassCard className="flex flex-wrap items-center gap-3 p-4">
        <div className="relative min-w-[220px] flex-1">
          <SearchIcon className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-faint" />
          <label htmlFor="product-search" className="sr-only">
            Search products
          </label>
          <input
            id="product-search"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setPage(1);
            }}
            placeholder="Search by name, SKU or brand"
            className="h-10 w-full rounded-2xl border border-white/70 bg-white/70 pl-10 pr-4 text-sm text-ink outline-none focus:border-electric/60" />
          
        </div>
        <Tabs
          tabs={[
          { id: 'all', label: 'All' },
          { id: 'active', label: 'Active' },
          { id: 'draft', label: 'Draft' },
          { id: 'scheduled', label: 'Scheduled' },
          { id: 'archived', label: 'Archived' }]
          }
          active={tab}
          onChange={(id) => {
            setTab(id);
            setPage(1);
          }} />
        
      </GlassCard>

      <DataTable
        rows={visible}
        empty="No products match this filter"
        columns={[
        {
          key: 'product',
          label: 'Product',
          render: (p) =>
          <div className="flex items-center gap-3">
                <img src={p.images[0]} alt="" className="h-11 w-11 rounded-xl object-cover" />
                <div className="min-w-0">
                  <p className="truncate font-semibold text-ink">{p.name}</p>
                  <p className="text-[11px] text-ink-faint">
                    {p.sku} · {p.brand}
                  </p>
                </div>
              </div>

        },
        { key: 'category', label: 'Category', render: (p) => <span className="text-ink-muted">{p.category}</span> },
        {
          key: 'price',
          label: 'Price',
          render: (p) =>
          <div>
                <p className="font-semibold text-ink">{formatKES(p.price)}</p>
                {p.oldPrice && <p className="text-[11px] text-ink-faint line-through">{formatKES(p.oldPrice)}</p>}
              </div>

        },
        {
          key: 'stock',
          label: 'Stock',
          render: (p) =>
          <div className="flex items-center gap-2">
                <span className="font-medium text-ink">{p.stock}</span>
                {p.stock === 0 ? <Badge tone="rose">Out</Badge> : p.stock <= 10 ? <Badge tone="amber">Low</Badge> : null}
              </div>

        },
        { key: 'status', label: 'Status', render: (p) => <StatusPill status={p.status} /> },
        {
          key: 'featured',
          label: 'Featured',
          align: 'center',
          render: (p) => p.featured ? <Badge tone="purple">Featured</Badge> : <span className="text-ink-faint">—</span>
        },
        {
          key: 'actions',
          label: 'Actions',
          align: 'right',
          render: (p) =>
          <div className="flex justify-end gap-1">
                <button
              onClick={() => toast({ title: 'Opening editor', description: p.name, variant: 'info' })}
              aria-label={`Edit ${p.name}`}
              className="rounded-xl p-2 text-ink-muted transition hover:bg-white hover:text-ink">
              
                  <PencilIcon className="h-3.5 w-3.5" />
                </button>
                <button
              onClick={() => toast({ title: 'Product duplicated', description: `${p.name} (copy)`, variant: 'success' })}
              aria-label={`Duplicate ${p.name}`}
              className="rounded-xl p-2 text-ink-muted transition hover:bg-white hover:text-ink">
              
                  <CopyIcon className="h-3.5 w-3.5" />
                </button>
                <button
              onClick={() => toast({ title: 'Product archived', description: p.name, variant: 'info' })}
              aria-label={`Archive ${p.name}`}
              className="rounded-xl p-2 text-ink-muted transition hover:bg-white hover:text-ink">
              
                  <ArchiveIcon className="h-3.5 w-3.5" />
                </button>
                <button
              onClick={() => setDeleting(p.id)}
              aria-label={`Delete ${p.name}`}
              className="rounded-xl p-2 text-ink-faint transition hover:bg-rose-50 hover:text-rose-500">
              
                  <Trash2Icon className="h-3.5 w-3.5" />
                </button>
              </div>

        }]
        } />
      

      <Pagination page={page} pages={pages} onChange={setPage} />

      <ConfirmDialog
        open={!!deleting}
        onClose={() => setDeleting(null)}
        onConfirm={() => toast({ title: 'Product deleted', variant: 'info' })}
        title="Delete this product?"
        message="It is removed from the storefront immediately. Past orders keep their record. Consider archiving instead."
        confirmLabel="Delete product"
        destructive />
      
    </div>);

}