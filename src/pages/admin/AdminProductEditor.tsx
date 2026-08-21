import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { CalendarIcon, CheckIcon, GripVerticalIcon, ImagePlusIcon, PlusIcon, VideoIcon, XIcon } from 'lucide-react';
import { AdminHeader } from '../../components/admin/AdminUI';
import { GlassCard } from '../../components/ui/Glass';
import { MagneticButton } from '../../components/ui/Button';
import { Badge } from '../../components/ui/Primitives';
import { Checkbox, Field, Select, Switch, TextArea } from '../../components/ui/Field';
import { useStore } from '../../contexts/StoreContext';
import { useCategories } from '../../lib/hooks';
import { post } from '../../lib/api';
import { cn } from '../../utils/format';

const steps = [
  { id: 'details', label: 'Product Details' },
  { id: 'media', label: 'Media & Variants' },
  { id: 'publish', label: 'Inventory & Publishing' },
];

const initialGallery: string[] = [];

export function AdminProductEditor() {
  const { toast } = useStore();
  const navigate = useNavigate();
  const { data: categories } = useCategories();
  const [step, setStep] = useState(0);
  const [saving, setSaving] = useState(false);
  const [gallery, setGallery] = useState(initialGallery);
  const [dragOver, setDragOver] = useState(false);
  const [form, setForm] = useState({
    name: '',
    sku: '',
    description: '',
    category: '',
    brand: '',
    price: '',
    discount: '',
    salePrice: '',
    inventory: '',
    weight: '',
    warehouse: 'nairobi',
    shippingClass: 'standard',
    seoTitle: '',
    seoDescription: '',
    publishAt: '',
  });
  const [colors, setColors] = useState<string[]>([]);
  const [sizes, setSizes] = useState<string[]>([]);
  const [newSize, setNewSize] = useState('');
  const [newColor, setNewColor] = useState('#10b981');
  const [status, setStatus] = useState('draft');
  const [featured, setFeatured] = useState(false);
  const [scheduled, setScheduled] = useState(false);
  const [tags, setTags] = useState('');
  const [trackInventory, setTrackInventory] = useState(true);
  const [allowBackorders, setAllowBackorders] = useState(false);

  const set = (key: keyof typeof form) => (v: string) => setForm((f) => ({ ...f, [key]: v }));

  const handleSave = async (publishStatus: string) => {
    setSaving(true);
    try {
      const categoryId = categories?.find((c: any) => c.name === form.category)?.id || null;
      const payload = {
        name: form.name || 'Untitled product',
        slug: (form.name || 'untitled').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, ''),
        tagline: '',
        description: form.description,
        brand: form.brand,
        category_id: categoryId,
        sku: form.sku,
        price: Number(form.price) || 0,
        old_price: form.discount ? Number(form.price) - Math.round(Number(form.price) * Number(form.discount) / 100) : null,
        stock: Number(form.inventory) || 0,
        reserved: 0,
        incoming: 0,
        weight: form.weight,
        tags: tags.split(',').map((t) => t.trim()).filter(Boolean),
        featured,
        status: publishStatus,
        has_video: false,
        rating: 0,
        review_count: 0,
        sold: 0,
        images: gallery,
        variants: [
          ...colors.map((c) => ({ type: 'color', label: c, value: c, swatch: c })),
          ...sizes.map((s) => ({ type: 'size', label: s, value: s })),
        ],
      };
      await post('/api/products', payload);
      toast({ title: publishStatus === 'active' ? 'Product published' : 'Draft saved', description: form.name || 'Untitled product', variant: 'success' });
      navigate('/admin/products');
    } catch (e: any) {
      toast({ title: 'Error saving product', description: e.message, variant: 'error' });
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-4">
      <AdminHeader
        title="Create product"
        subtitle={`Step ${step + 1} of 3 · ${steps[step].label}`}
        actions={
          <>
            <MagneticButton variant="glass" size="sm" onClick={() => navigate('/admin/products')}>
              Cancel
            </MagneticButton>
            <MagneticButton variant="glass" size="sm" onClick={() => handleSave('draft')} disabled={saving}>
              Save draft
            </MagneticButton>
            {step === 2 && (
              <MagneticButton size="sm" onClick={() => handleSave('active')} disabled={saving}>
                Publish
              </MagneticButton>
            )}
          </>
        }
      />

      {/* Stepper */}
      <div className="flex items-center gap-2 max-w-3xl">
        {steps.map((s, i) => (
          <React.Fragment key={s.id}>
            <button
              onClick={() => setStep(i)}
              className={cn(
                'flex items-center gap-2 rounded-2xl px-4 py-2.5 text-[13px] font-semibold transition',
                i === step
                  ? 'bg-ink text-white shadow-lift'
                  : i < step
                    ? 'bg-emerald2/10 text-emerald2'
                    : 'border border-white/70 bg-white/60 text-ink-muted hover:bg-white hover:text-ink'
              )}
            >
              {i < step ? (
                <CheckIcon className="h-3.5 w-3.5" />
              ) : (
                <span className="flex h-5 w-5 items-center justify-center rounded-full bg-current/10 text-[11px]">
                  {i + 1}
                </span>
              )}
              {s.label}
            </button>
            {i < steps.length - 1 && (
              <div className={cn('h-px flex-1', i < step ? 'bg-emerald2/30' : 'bg-black/10')} />
            )}
          </React.Fragment>
        ))}
      </div>

      <div className="grid gap-4 xl:grid-cols-[1.7fr_1fr] xl:items-start">
        <GlassCard className="p-6">
          {/* Step 1: Product Details */}
          {step === 0 && (
            <div className="space-y-4">
              <Field label="Product name" value={form.name} onChange={set('name')} required placeholder="Drift Runner" />
              <div className="grid gap-4 sm:grid-cols-2">
                <Field label="SKU" value={form.sku} onChange={set('sku')} placeholder="KOV-DRF-01" />
                <Field label="Brand" value={form.brand} onChange={set('brand')} placeholder="Kova" />
              </div>
              <Select
                label="Category"
                value={form.category}
                onChange={set('category')}
                options={[
                  { label: 'Select category', value: '' },
                  ...(categories || []).map((c: any) => ({ label: c.name, value: c.name })),
                ]}
              />
              <TextArea label="Description" value={form.description} onChange={set('description')} rows={5} hint="Shown on the product page under Details." />
              <div className="grid gap-4 sm:grid-cols-3">
                <Field label="Price (KSh)" value={form.price} onChange={set('price')} inputMode="numeric" />
                <Field label="Discount %" value={form.discount} onChange={set('discount')} inputMode="numeric" />
                <Field label="Sale price (KSh)" value={form.salePrice} onChange={set('salePrice')} inputMode="numeric" />
              </div>
              <Field label="Product tags" value={tags} onChange={setTags} hint="Comma separated. Used for search and related products." />
            </div>
          )}

          {/* Step 2: Media & Variants */}
          {step === 1 && (
            <div className="space-y-8">
              {/* Media section */}
              <div className="space-y-5">
                <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-ink-faint">Media</p>
                <div
                  onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
                  onDragLeave={() => setDragOver(false)}
                  onDrop={(e) => {
                    e.preventDefault();
                    setDragOver(false);
                    setGallery((g) => [...g, `https://placehold.co/400x400?text=Image+${g.length + 1}`]);
                    toast({ title: 'Image uploaded', description: '1 file added to the gallery', variant: 'success' });
                  }}
                  className={cn(
                    'flex flex-col items-center justify-center rounded-3xl border-2 border-dashed px-6 py-10 text-center transition',
                    dragOver ? 'border-electric bg-electric/5' : 'border-black/10 bg-white/50'
                  )}
                >
                  <ImagePlusIcon className="h-7 w-7 text-ink-faint" />
                  <p className="mt-3 text-sm font-semibold text-ink">Drag and drop images or videos</p>
                  <p className="mt-1 text-xs text-ink-muted">PNG, JPG or MP4 up to 40 MB · first image becomes the thumbnail</p>
                  <MagneticButton
                    variant="glass"
                    size="sm"
                    className="mt-4"
                    onClick={() => {
                      setGallery((g) => [...g, `https://placehold.co/400x400?text=Image+${g.length + 1}`]);
                      toast({ title: 'Image added', variant: 'success' });
                    }}
                  >
                    Browse files
                  </MagneticButton>
                </div>

                {gallery.length > 0 && (
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-ink-faint">Gallery · drag to reorder</p>
                    <div className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-4">
                      {gallery.map((img, i) => (
                        <motion.div key={`${img}-${i}`} layout className="group relative overflow-hidden rounded-2xl border border-white/70 bg-white/60">
                          <img src={img} alt="" className="aspect-square w-full object-cover" />
                          <span className="absolute left-2 top-2 rounded-lg bg-white/85 p-1 text-ink-muted backdrop-blur">
                            <GripVerticalIcon className="h-3.5 w-3.5" />
                          </span>
                          {i === 0 && <span className="absolute bottom-2 left-2"><Badge tone="blue">Thumbnail</Badge></span>}
                          <button
                            onClick={() => setGallery((g) => g.filter((_, idx) => idx !== i))}
                            aria-label="Remove image"
                            className="absolute right-2 top-2 rounded-lg bg-white/85 p-1 text-ink-muted opacity-0 backdrop-blur transition group-hover:opacity-100 hover:text-rose-500"
                          >
                            <XIcon className="h-3.5 w-3.5" />
                          </button>
                        </motion.div>
                      ))}
                      <button
                        onClick={() => toast({ title: 'Video upload', description: 'Select an MP4 up to 40 MB', variant: 'info' })}
                        className="flex aspect-square flex-col items-center justify-center gap-2 rounded-2xl border-2 border-dashed border-black/10 text-ink-faint transition hover:border-electric hover:text-electric"
                      >
                        <VideoIcon className="h-5 w-5" />
                        <span className="text-[11px] font-semibold">Add video</span>
                      </button>
                    </div>
                  </div>
                )}
              </div>

              {/* Variants section */}
              <div className="space-y-6">
                <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-ink-faint">Variants</p>
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-ink-faint">Colours</p>
                  <div className="mt-3 flex flex-wrap items-center gap-2">
                    {colors.map((c, i) => (
                      <span key={`${c}-${i}`} className="flex items-center gap-2 rounded-2xl border border-white/70 bg-white/60 py-1.5 pl-2 pr-3">
                        <span className="h-6 w-6 rounded-full border border-black/10" style={{ background: c }} />
                        <span className="text-[12px] font-medium text-ink">{c}</span>
                        <button onClick={() => setColors((prev) => prev.filter((_, idx) => idx !== i))} aria-label={`Remove colour ${c}`} className="text-ink-faint hover:text-rose-500">
                          <XIcon className="h-3 w-3" />
                        </button>
                      </span>
                    ))}
                    <div className="flex items-center gap-2">
                      <input
                        type="color"
                        value={newColor}
                        onChange={(e) => setNewColor(e.target.value)}
                        className="h-8 w-8 cursor-pointer rounded-full border-0"
                      />
                      <button
                        onClick={() => { if (!colors.includes(newColor)) setColors((prev) => [...prev, newColor]); }}
                        className="inline-flex h-9 items-center gap-1 rounded-2xl border border-dashed border-black/15 px-3 text-[12px] font-semibold text-ink-muted hover:border-electric hover:text-electric"
                      >
                        <PlusIcon className="h-3.5 w-3.5" /> Add colour
                      </button>
                    </div>
                  </div>
                </div>

                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-ink-faint">Sizes</p>
                  <div className="mt-3 flex flex-wrap items-center gap-2">
                    {sizes.map((s, i) => (
                      <span key={`${s}-${i}`} className="flex items-center gap-2 rounded-xl bg-ink px-3 py-2 text-[12px] font-semibold text-white">
                        {s}
                        <button onClick={() => setSizes((prev) => prev.filter((_, idx) => idx !== i))} aria-label={`Remove size ${s}`}>
                          <XIcon className="h-3 w-3" />
                        </button>
                      </span>
                    ))}
                  </div>
                  <form
                    className="mt-3 flex max-w-xs gap-2"
                    onSubmit={(e) => {
                      e.preventDefault();
                      if (!newSize.trim()) return;
                      setSizes((prev) => [...prev, newSize.trim()]);
                      setNewSize('');
                    }}
                  >
                    <label htmlFor="new-size" className="sr-only">New size</label>
                    <input
                      id="new-size"
                      value={newSize}
                      onChange={(e) => setNewSize(e.target.value)}
                      placeholder="43"
                      className="h-10 flex-1 rounded-2xl border border-white/70 bg-white/70 px-3 text-sm outline-none focus:border-electric/60"
                    />
                    <MagneticButton type="submit" variant="glass" size="sm">
                      Add size
                    </MagneticButton>
                  </form>
                </div>

                {(colors.length > 0 || sizes.length > 0) && (
                  <div className="rounded-3xl border border-white/70 bg-white/55 p-4">
                    <p className="text-[13px] font-semibold text-ink">
                      {colors.length * sizes.length || colors.length || sizes.length} variant combinations
                    </p>
                    <p className="mt-1 text-xs text-ink-muted">Each combination gets its own stock count once you save.</p>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Step 3: Inventory, Shipping & Publishing */}
          {step === 2 && (
            <div className="space-y-8">
              {/* Inventory & Shipping */}
              <div className="space-y-4">
                <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-ink-faint">Inventory & Shipping</p>
                <Switch checked={trackInventory} onChange={setTrackInventory} label="Track inventory for this product" />
                <div className="grid gap-4 sm:grid-cols-2">
                  <Field label="Units in stock" value={form.inventory} onChange={set('inventory')} inputMode="numeric" />
                  <Field label="Weight" value={form.weight} onChange={set('weight')} placeholder="248 g" />
                </div>
                <div className="grid gap-4 sm:grid-cols-2">
                  <Select
                    label="Warehouse"
                    value={form.warehouse}
                    onChange={set('warehouse')}
                    options={[
                      { label: 'Nairobi · Industrial Area', value: 'nairobi' },
                      { label: 'Mombasa · Port Reitz', value: 'mombasa' },
                      { label: 'Kisumu · Kondele', value: 'kisumu' },
                    ]}
                  />
                  <Select
                    label="Shipping class"
                    value={form.shippingClass}
                    onChange={set('shippingClass')}
                    options={[
                      { label: 'Standard parcel', value: 'standard' },
                      { label: 'Fragile · extra packing', value: 'fragile' },
                      { label: 'Oversized', value: 'oversized' },
                    ]}
                  />
                </div>
                <Checkbox checked={allowBackorders} onChange={setAllowBackorders} label="Allow backorders when stock reaches zero" />
              </div>

              {/* SEO & Publishing */}
              <div className="space-y-4">
                <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-ink-faint">SEO & Publishing</p>
                <Field label="SEO title" value={form.seoTitle} onChange={set('seoTitle')} hint="Recommended: under 60 characters" />
                <TextArea label="Meta description" value={form.seoDescription} onChange={set('seoDescription')} rows={3} hint="Recommended: under 160 characters" />
                <Select
                  label="Status"
                  value={status}
                  onChange={setStatus}
                  options={[
                    { label: 'Draft', value: 'draft' },
                    { label: 'Active', value: 'active' },
                    { label: 'Archived', value: 'archived' },
                  ]}
                />
                <Switch checked={featured} onChange={setFeatured} label="Show as a featured product on the homepage" />
                <Switch checked={scheduled} onChange={setScheduled} label="Schedule publishing" />
                {scheduled && (
                  <Field label="Publish at" type="datetime-local" value={form.publishAt} onChange={set('publishAt')} icon={<CalendarIcon className="h-4 w-4" />} />
                )}
              </div>
            </div>
          )}
        </GlassCard>

        <div className="space-y-4">
          <GlassCard className="p-5">
            <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-ink-faint">Storefront preview</p>
            <div className="mt-3 overflow-hidden rounded-2xl border border-white/70 bg-white/70">
              <img src={gallery[0] || 'https://placehold.co/400x500?text=Product+Image'} alt="" className="aspect-[4/5] w-full object-cover" />
              <div className="p-3">
                <p className="text-[13px] font-semibold text-ink">{form.name || 'Untitled product'}</p>
                <p className="mt-0.5 text-[11px] text-ink-faint">{form.brand || 'Brand'} · {form.category || 'Category'}</p>
                <p className="mt-2 font-display text-[15px] font-semibold text-ink">
                  {form.price ? `KSh ${Number(form.price).toLocaleString()}` : 'KSh —'}
                </p>
              </div>
            </div>
          </GlassCard>

          <GlassCard className="p-5">
            <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-ink-faint">Publishing</p>
            <div className="mt-3 space-y-2 text-[13px]">
              <div className="flex items-center justify-between">
                <span className="text-ink-muted">Status</span>
                <Badge tone={status === 'active' ? 'emerald' : 'neutral'}>{status}</Badge>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-ink-muted">Featured</span>
                <span className="font-medium text-ink">{featured ? 'Yes' : 'No'}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-ink-muted">Media</span>
                <span className="font-medium text-ink">{gallery.length} files</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-ink-muted">Variants</span>
                <span className="font-medium text-ink">{colors.length * sizes.length || colors.length || sizes.length}</span>
              </div>
            </div>
          </GlassCard>

          {/* Navigation buttons */}
          <div className="flex gap-2">
            {step > 0 && (
              <MagneticButton variant="glass" size="sm" className="flex-1" onClick={() => setStep((s) => s - 1)}>
                Back
              </MagneticButton>
            )}
            {step < 2 && (
              <MagneticButton size="sm" className="flex-1" onClick={() => setStep((s) => s + 1)}>
                Continue
              </MagneticButton>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
