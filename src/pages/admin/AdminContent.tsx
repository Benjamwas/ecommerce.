import React, { useState } from 'react';
import { FileTextIcon, MegaphoneIcon, PlusIcon } from 'lucide-react';
import { AdminHeader, DataTable, StatusPill } from '../../components/admin/AdminUI';
import { GlassCard } from '../../components/ui/Glass';
import { MagneticButton } from '../../components/ui/Button';
import { Badge, Tabs } from '../../components/ui/Primitives';
import { Field, Switch, TextArea } from '../../components/ui/Field';
import { productImages } from '../../data/products';
import { useStore } from '../../contexts/StoreContext';

const banners = [
{ id: 'b1', title: 'Aurora Pro has landed', placement: 'Homepage hero', status: 'active', image: productImages.phone, clicks: '18,420' },
{ id: 'b2', title: 'Flash sale · 25% off electronics', placement: 'Homepage strip', status: 'active', image: productImages.headphones, clicks: '9,180' },
{ id: 'b3', title: 'Winter layers, Kenyan weather', placement: 'Category banner', status: 'scheduled', image: productImages.jacket, clicks: '—' }];


const pages = [
{ id: 'p1', title: 'About Aurea', slug: '/about', updated: '2 Aug 2026', status: 'active' },
{ id: 'p2', title: 'Contact', slug: '/contact', updated: '28 Jul 2026', status: 'active' },
{ id: 'p3', title: 'Shipping policy', slug: '/policies/shipping', updated: '14 Jul 2026', status: 'active' },
{ id: 'p4', title: 'Returns & refunds', slug: '/policies/returns', updated: '14 Jul 2026', status: 'active' },
{ id: 'p5', title: 'Privacy policy', slug: '/policies/privacy', updated: '3 Jun 2026', status: 'active' },
{ id: 'p6', title: 'Careers at Aurea', slug: '/careers', updated: '—', status: 'draft' }];


const posts = [
{ id: 'bl1', title: 'How we test every product before listing it', author: 'Joseph Kamau', date: '1 Aug 2026', status: 'active' },
{ id: 'bl2', title: 'A guide to buying your first mirrorless camera', author: 'Wanjiku Mbugua', date: '24 Jul 2026', status: 'active' },
{ id: 'bl3', title: 'Why we price in shillings, not dollars', author: 'Joseph Kamau', date: '—', status: 'draft' }];


export function AdminContent() {
  const { toast } = useStore();
  const [tab, setTab] = useState('banners');
  const [announcement, setAnnouncement] = useState('Free delivery on orders over KSh 20,000 · this week only');
  const [announcementOn, setAnnouncementOn] = useState(true);
  const [footerNote, setFooterNote] = useState('© 2026 Aurea Commerce Ltd. Nairobi, Kenya.');

  return (
    <div className="space-y-4">
      <AdminHeader
        title="Content"
        subtitle="Banners, pages, blogs and the storefront announcement bar"
        actions={
        <MagneticButton size="sm" onClick={() => toast({ title: 'New content block', description: 'Choose a template to start', variant: 'info' })}>
            <PlusIcon className="h-3.5 w-3.5" /> New content
          </MagneticButton>
        } />
      

      <GlassCard className="p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="flex items-center gap-2 font-display text-base font-semibold tracking-[-0.02em] text-ink">
            <MegaphoneIcon className="h-4 w-4 text-electric" /> Announcement bar
          </h2>
          <Switch checked={announcementOn} onChange={setAnnouncementOn} label="Visible on the storefront" />
        </div>
        <div className="mt-4 space-y-4">
          <Field label="Announcement text" value={announcement} onChange={setAnnouncement} />
          <MagneticButton size="sm" onClick={() => toast({ title: 'Announcement saved', variant: 'success' })}>
            Save announcement
          </MagneticButton>
        </div>
      </GlassCard>

      <Tabs
        tabs={[
        { id: 'banners', label: 'Banners' },
        { id: 'pages', label: 'Pages & policies' },
        { id: 'blogs', label: 'Blog posts' },
        { id: 'footer', label: 'Footer' }]
        }
        active={tab}
        onChange={setTab}
        className="max-w-xl" />
      

      {tab === 'banners' &&
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {banners.map((b) =>
        <GlassCard key={b.id} hover className="overflow-hidden p-0">
              <img src={b.image} alt="" className="aspect-[16/9] w-full object-cover" />
              <div className="p-5">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="font-display text-[15px] font-semibold text-ink">{b.title}</p>
                    <p className="mt-0.5 text-xs text-ink-muted">{b.placement}</p>
                  </div>
                  <StatusPill status={b.status} />
                </div>
                <p className="mt-3 text-[11px] text-ink-faint">{b.clicks} clicks this month</p>
                <MagneticButton variant="glass" size="sm" className="mt-4" onClick={() => toast({ title: 'Editing banner', description: b.title, variant: 'info' })}>
                  Edit banner
                </MagneticButton>
              </div>
            </GlassCard>
        )}
        </div>
      }

      {tab === 'pages' &&
      <DataTable
        rows={pages}
        columns={[
        {
          key: 'title',
          label: 'Page',
          render: (p) =>
          <div className="flex items-center gap-2.5">
                  <FileTextIcon className="h-4 w-4 text-ink-faint" />
                  <span className="font-semibold text-ink">{p.title}</span>
                </div>

        },
        { key: 'slug', label: 'URL', render: (p) => <span className="text-ink-muted">{p.slug}</span> },
        { key: 'updated', label: 'Last updated', render: (p) => <span className="text-ink-muted">{p.updated}</span> },
        { key: 'status', label: 'Status', render: (p) => <StatusPill status={p.status} /> },
        {
          key: 'actions',
          label: '',
          align: 'right',
          render: (p) =>
          <button onClick={() => toast({ title: 'Editing page', description: p.title, variant: 'info' })} className="text-[12px] font-semibold text-electric hover:underline">
                  Edit
                </button>

        }]
        } />

      }

      {tab === 'blogs' &&
      <DataTable
        rows={posts}
        columns={[
        { key: 'title', label: 'Post', render: (p) => <span className="font-semibold text-ink">{p.title}</span> },
        { key: 'author', label: 'Author', render: (p) => <span className="text-ink-muted">{p.author}</span> },
        { key: 'date', label: 'Published', render: (p) => <span className="text-ink-muted">{p.date}</span> },
        { key: 'status', label: 'Status', render: (p) => <StatusPill status={p.status} /> }]
        } />

      }

      {tab === 'footer' &&
      <GlassCard className="p-6">
          <h2 className="font-display text-base font-semibold tracking-[-0.02em] text-ink">Footer content</h2>
          <div className="mt-4 space-y-4">
            <TextArea label="Copyright line" value={footerNote} onChange={setFooterNote} rows={2} />
            <div className="flex flex-wrap gap-2">
              {['Shop', 'Account', 'Company', 'Policies'].map((col) =>
            <Badge key={col} tone="neutral">
                  {col} column · 4 links
                </Badge>
            )}
            </div>
            <MagneticButton size="sm" onClick={() => toast({ title: 'Footer updated', variant: 'success' })}>
              Save footer
            </MagneticButton>
          </div>
        </GlassCard>
      }
    </div>);

}