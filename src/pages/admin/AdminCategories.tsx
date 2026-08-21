import { useState } from 'react';
import { EyeIcon, EyeOffIcon, GripVerticalIcon, PlusIcon } from 'lucide-react';
import { AdminHeader } from '../../components/admin/AdminUI';
import { GlassCard } from '../../components/ui/Glass';
import { MagneticButton } from '../../components/ui/Button';
import { Badge } from '../../components/ui/Primitives';
import { GlassModal } from '../../components/ui/Overlay';
import { Field, Select, Switch, TextArea } from '../../components/ui/Field';
import { useCategories } from '../../lib/hooks';
import { post, put } from '../../lib/api';
import { useStore } from '../../contexts/StoreContext';

export function AdminCategories() {
  const { toast } = useStore();
  const { data: categories, refetch } = useCategories();
  const [creating, setCreating] = useState(false);
  const [draft, setDraft] = useState({ name: '', parent: 'none', blurb: '' });
  const [featuredOnly, setFeaturedOnly] = useState(false);

  const list = categories || [];
  const visible = featuredOnly ? list.filter((c: any) => c.featured) : list;

  const handleCreate = async () => {
    try {
      await post('/api/categories', {
        name: draft.name,
        slug: draft.name.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
        blurb: draft.blurb,
        icon: 'Tag',
        accent: 'from-[#0a84ff] to-[#22d3ee]',
        image: 'https://placehold.co/400x300?text=Category',
        featured: false,
        visible: true,
        parent_id: draft.parent === 'none' ? null : draft.parent,
      });
      setCreating(false);
      setDraft({ name: '', parent: 'none', blurb: '' });
      toast({ title: 'Category created', description: draft.name || 'Untitled', variant: 'success' });
      refetch();
    } catch (e: any) {
      toast({ title: 'Error', description: e.message, variant: 'error' });
    }
  };

  const toggleVisibility = async (c: any) => {
    try {
      await put(`/api/categories/${c.id}`, { visible: !c.visible });
      toast({ title: c.visible ? 'Category hidden' : 'Category visible', description: c.name, variant: 'info' });
      refetch();
    } catch (e: any) {
      toast({ title: 'Error', description: e.message, variant: 'error' });
    }
  };

  const toggleFeatured = async (c: any) => {
    try {
      await put(`/api/categories/${c.id}`, { featured: !c.featured });
      refetch();
    } catch (e: any) {
      toast({ title: 'Error', description: e.message, variant: 'error' });
    }
  };

  return (
    <div className="space-y-4">
      <AdminHeader
        title="Categories"
        subtitle={`${list.length} categories`}
        actions={
          <MagneticButton size="sm" onClick={() => setCreating(true)}>
            <PlusIcon className="h-3.5 w-3.5" /> New category
          </MagneticButton>
        }
      />

      <GlassCard className="flex flex-wrap items-center justify-between gap-3 p-4">
        <Switch checked={featuredOnly} onChange={setFeaturedOnly} label="Show featured only" />
        <p className="text-xs text-ink-muted">Featured categories appear in the homepage grid and search overlay.</p>
      </GlassCard>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {visible.map((c: any) => (
          <GlassCard key={c.id} hover className="overflow-hidden p-0">
            <div className="relative aspect-[16/9]">
              <img src={c.image || 'https://placehold.co/400x300?text=Category'} alt="" className="h-full w-full object-cover" />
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
                  <p className="mt-0.5 text-xs text-ink-muted">{c.blurb}</p>
                </div>
                <button onClick={() => toggleVisibility(c)} aria-label={c.visible ? `Hide ${c.name}` : `Show ${c.name}`} className="rounded-xl p-2 text-ink-muted transition hover:bg-white hover:text-ink">
                  {c.visible ? <EyeIcon className="h-4 w-4" /> : <EyeOffIcon className="h-4 w-4" />}
                </button>
              </div>
              <div className="mt-4 flex gap-2">
                <MagneticButton variant="glass" size="sm" onClick={() => toast({ title: 'Editing category', description: c.name, variant: 'info' })}>
                  Edit
                </MagneticButton>
                <MagneticButton variant="ghost" size="sm" onClick={() => toggleFeatured(c)}>
                  {c.featured ? 'Unfeature' : 'Feature'}
                </MagneticButton>
              </div>
            </div>
          </GlassCard>
        ))}
      </div>

      <GlassModal
        open={creating}
        onClose={() => setCreating(false)}
        title="New category"
        description="Categories can nest one level deep and carry their own banner."
        footer={
          <div className="flex justify-end gap-2">
            <MagneticButton variant="glass" size="sm" onClick={() => setCreating(false)}>Cancel</MagneticButton>
            <MagneticButton size="sm" onClick={handleCreate}>Create category</MagneticButton>
          </div>
        }
      >
        <div className="space-y-4">
          <Field label="Name" value={draft.name} onChange={(v) => setDraft((d) => ({ ...d, name: v }))} />
          <Select
            label="Parent category"
            value={draft.parent}
            onChange={(v) => setDraft((d) => ({ ...d, parent: v }))}
            options={[{ label: 'None (top level)', value: 'none' }, ...list.map((c: any) => ({ label: c.name, value: c.id }))]}
          />
          <TextArea label="Short description" value={draft.blurb} onChange={(v) => setDraft((d) => ({ ...d, blurb: v }))} rows={2} />
        </div>
      </GlassModal>
    </div>
  );
}
