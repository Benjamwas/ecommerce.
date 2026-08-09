import React, { useState } from 'react';
import { EyeIcon, EyeOffIcon, GripVerticalIcon, PlusIcon } from 'lucide-react';
import { AdminHeader } from '../../components/admin/AdminUI';
import { GlassCard } from '../../components/ui/Glass';
import { MagneticButton } from '../../components/ui/Button';
import { Badge } from '../../components/ui/Primitives';
import { GlassModal } from '../../components/ui/Overlay';
import { Field, Select, Switch, TextArea } from '../../components/ui/Field';
import { categories as seed } from '../../data/categories';
import { useStore } from '../../contexts/StoreContext';

export function AdminCategories() {
  const { toast } = useStore();
  const [list, setList] = useState(seed);
  const [creating, setCreating] = useState(false);
  const [draft, setDraft] = useState({ name: '', parent: 'none', blurb: '' });
  const [featuredOnly, setFeaturedOnly] = useState(false);

  const visible = featuredOnly ? list.filter((c) => c.featured) : list;

  return (
    <div className="space-y-4">
      <AdminHeader
        title="Categories"
        subtitle={`${list.length} categories · drag to change storefront ordering`}
        actions={
        <MagneticButton size="sm" onClick={() => setCreating(true)}>
            <PlusIcon className="h-3.5 w-3.5" /> New category
          </MagneticButton>
        } />
      

      <GlassCard className="flex flex-wrap items-center justify-between gap-3 p-4">
        <Switch checked={featuredOnly} onChange={setFeaturedOnly} label="Show featured only" />
        <p className="text-xs text-ink-muted">Featured categories appear in the homepage grid and search overlay.</p>
      </GlassCard>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {visible.map((c) =>
        <GlassCard key={c.id} hover className="overflow-hidden p-0">
            <div className="relative aspect-[16/9]">
              <img src={c.image} alt="" className="h-full w-full object-cover" />
              <div className={`absolute inset-0 bg-gradient-to-tr ${c.accent} opacity-25`} />
              <span className="absolute left-3 top-3 rounded-lg bg-white/85 p-1.5 text-ink-muted backdrop-blur">
                <GripVerticalIcon className="h-3.5 w-3.5" />
              </span>
              <div className="absolute right-3 top-3 flex gap-1.5">
                {c.featured && <Badge tone="purple">Featured</Badge>}
                {!c.visible && <Badge tone="rose">Hidden</Badge>}
              </div>
            </div>
            <div className="p-5">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <h2 className="font-display text-[15px] font-semibold text-ink">{c.name}</h2>
                  <p className="mt-0.5 text-xs text-ink-muted">
                    {c.blurb} · {c.count} products
                  </p>
                  {c.parent && <p className="mt-1 text-[11px] text-ink-faint">Nested under {c.parent}</p>}
                </div>
                <button
                onClick={() => {
                  setList((prev) => prev.map((x) => x.id === c.id ? { ...x, visible: !x.visible } : x));
                  toast({ title: c.visible ? 'Category hidden' : 'Category visible', description: c.name, variant: 'info' });
                }}
                aria-label={c.visible ? `Hide ${c.name}` : `Show ${c.name}`}
                className="rounded-xl p-2 text-ink-muted transition hover:bg-white hover:text-ink">
                
                  {c.visible ? <EyeIcon className="h-4 w-4" /> : <EyeOffIcon className="h-4 w-4" />}
                </button>
              </div>
              <div className="mt-4 flex gap-2">
                <MagneticButton variant="glass" size="sm" onClick={() => toast({ title: 'Editing category', description: c.name, variant: 'info' })}>
                  Edit
                </MagneticButton>
                <MagneticButton
                variant="ghost"
                size="sm"
                onClick={() => {
                  setList((prev) => prev.map((x) => x.id === c.id ? { ...x, featured: !x.featured } : x));
                }}>
                
                  {c.featured ? 'Unfeature' : 'Feature'}
                </MagneticButton>
              </div>
            </div>
          </GlassCard>
        )}
      </div>

      <GlassModal
        open={creating}
        onClose={() => setCreating(false)}
        title="New category"
        description="Categories can nest one level deep and carry their own banner."
        footer={
        <div className="flex justify-end gap-2">
            <MagneticButton variant="glass" size="sm" onClick={() => setCreating(false)}>
              Cancel
            </MagneticButton>
            <MagneticButton
            size="sm"
            onClick={() => {
              setCreating(false);
              toast({ title: 'Category created', description: draft.name || 'Untitled', variant: 'success' });
            }}>
            
              Create category
            </MagneticButton>
          </div>
        }>
        
        <div className="space-y-4">
          <Field label="Name" value={draft.name} onChange={(v) => setDraft((d) => ({ ...d, name: v }))} />
          <Select
            label="Parent category"
            value={draft.parent}
            onChange={(v) => setDraft((d) => ({ ...d, parent: v }))}
            options={[{ label: 'None (top level)', value: 'none' }, ...seed.map((c) => ({ label: c.name, value: c.slug }))]} />
          
          <TextArea label="Short description" value={draft.blurb} onChange={(v) => setDraft((d) => ({ ...d, blurb: v }))} rows={2} />
          <div className="rounded-3xl border-2 border-dashed border-black/10 bg-white/50 px-6 py-8 text-center">
            <p className="text-sm font-semibold text-ink">Drop a banner image</p>
            <p className="mt-1 text-xs text-ink-muted">1600 × 900 recommended</p>
          </div>
        </div>
      </GlassModal>
    </div>);

}