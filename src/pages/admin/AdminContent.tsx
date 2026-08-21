import { useState } from 'react';
import { FileTextIcon, MegaphoneIcon, PlusIcon } from 'lucide-react';
import { AdminHeader, DataTable, StatusPill } from '../../components/admin/AdminUI';
import { GlassCard } from '../../components/ui/Glass';
import { MagneticButton } from '../../components/ui/Button';
import { Tabs } from '../../components/ui/Primitives';
import { Field, Switch, TextArea } from '../../components/ui/Field';
import { useBanners, usePages, useBlogs } from '../../lib/hooks';
import { useStore } from '../../contexts/StoreContext';
import { put } from '../../lib/api';

export function AdminContent() {
  const { toast } = useStore();
  const [tab, setTab] = useState('banners');
  const { data: bannersData } = useBanners();
  const { data: pagesData } = usePages();
  const { data: blogsData } = useBlogs();
  const [announcement, setAnnouncement] = useState('Free delivery on orders over KSh 20,000');
  const [announcementOn, setAnnouncementOn] = useState(true);
  const [footerNote, setFooterNote] = useState('© 2026 Delish Commerce Ltd. Nairobi, Kenya.');

  const banners = bannersData || [];
  const pages = pagesData || [];
  const blogs = blogsData || [];

  const handleAnnouncement = async () => {
    try {
      await put('/api/content/announcements', { text: announcement, visible: announcementOn });
      toast({ title: 'Announcement saved', variant: 'success' });
    } catch (e: any) {
      toast({ title: 'Error', description: e.message, variant: 'error' });
    }
  };

  const handleFooter = async () => {
    try {
      await put('/api/content/footer', { copyright: footerNote });
      toast({ title: 'Footer updated', variant: 'success' });
    } catch (e: any) {
      toast({ title: 'Error', description: e.message, variant: 'error' });
    }
  };

  return (
    <div className="space-y-4">
      <AdminHeader
        title="Content"
        subtitle="Banners, pages, blogs and the storefront announcement bar"
        actions={<MagneticButton size="sm" onClick={() => toast({ title: 'New content block', variant: 'info' })}><PlusIcon className="h-3.5 w-3.5" /> New content</MagneticButton>}
      />

      <GlassCard className="p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="flex items-center gap-2 font-display text-base font-semibold tracking-[-0.02em] text-ink">
            <MegaphoneIcon className="h-4 w-4 text-electric" /> Announcement bar
          </h2>
          <Switch checked={announcementOn} onChange={setAnnouncementOn} label="Visible on the storefront" />
        </div>
        <div className="mt-4 space-y-4">
          <Field label="Announcement text" value={announcement} onChange={setAnnouncement} />
          <MagneticButton size="sm" onClick={handleAnnouncement}>Save announcement</MagneticButton>
        </div>
      </GlassCard>

      <Tabs tabs={[{ id: 'banners', label: 'Banners' }, { id: 'pages', label: 'Pages & policies' }, { id: 'blogs', label: 'Blog posts' }, { id: 'footer', label: 'Footer' }]} active={tab} onChange={setTab} className="max-w-xl" />

      {tab === 'banners' && (
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {banners.map((b: any) => (
            <GlassCard key={b.id} hover className="overflow-hidden p-0">
              <img src={b.image || 'https://placehold.co/400x225?text=Banner'} alt="" className="aspect-[16/9] w-full object-cover" />
              <div className="p-5">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="font-display text-[15px] font-semibold text-ink">{b.title}</p>
                    <p className="mt-0.5 text-xs text-ink-muted">{b.placement}</p>
                  </div>
                  <StatusPill status={b.status} />
                </div>
                <p className="mt-3 text-[11px] text-ink-faint">{b.clicks || '0'} clicks this month</p>
              </div>
            </GlassCard>
          ))}
        </div>
      )}

      {tab === 'pages' && (
        <DataTable rows={pages} columns={[
          { key: 'title', label: 'Page', render: (p: any) => <div className="flex items-center gap-2.5"><FileTextIcon className="h-4 w-4 text-ink-faint" /><span className="font-semibold text-ink">{p.title}</span></div> },
          { key: 'slug', label: 'URL', render: (p: any) => <span className="text-ink-muted">{p.slug}</span> },
          { key: 'status', label: 'Status', render: (p: any) => <StatusPill status={p.status} /> },
        ]} />
      )}

      {tab === 'blogs' && (
        <DataTable rows={blogs} columns={[
          { key: 'title', label: 'Post', render: (p: any) => <span className="font-semibold text-ink">{p.title}</span> },
          { key: 'author', label: 'Author', render: (p: any) => <span className="text-ink-muted">{p.author}</span> },
          { key: 'status', label: 'Status', render: (p: any) => <StatusPill status={p.status} /> },
        ]} />
      )}

      {tab === 'footer' && (
        <GlassCard className="p-6">
          <h2 className="font-display text-base font-semibold tracking-[-0.02em] text-ink">Footer content</h2>
          <div className="mt-4 space-y-4">
            <TextArea label="Copyright line" value={footerNote} onChange={setFooterNote} rows={2} />
            <MagneticButton size="sm" onClick={handleFooter}>Save footer</MagneticButton>
          </div>
        </GlassCard>
      )}
    </div>
  );
}
