import React, { useState } from 'react';
import { FolderIcon, ImageIcon, SearchIcon, UploadCloudIcon, VideoIcon } from 'lucide-react';
import { AdminHeader, StatCard } from '../../components/admin/AdminUI';
import { GlassCard } from '../../components/ui/Glass';
import { MagneticButton } from '../../components/ui/Button';
import { Badge } from '../../components/ui/Primitives';
import { mediaLibrary } from '../../data/analytics';
import { productImages } from '../../data/products';
import { useStore } from '../../contexts/StoreContext';
import { cn } from '../../utils/format';

const folders = ['All files', 'Products', 'Hero backgrounds', 'Promotions', 'Collections'];
const thumbs = [productImages.phone, productImages.headphones, productImages.sneaker, productImages.jacket, productImages.skincare, productImages.lamp];

export function AdminMedia() {
  const { toast } = useStore();
  const [folder, setFolder] = useState('All files');
  const [query, setQuery] = useState('');
  const [dragOver, setDragOver] = useState(false);

  const files = mediaLibrary.filter(
    (f) => (folder === 'All files' || f.folder === folder) && f.name.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div className="space-y-4">
      <AdminHeader
        title="Media library"
        subtitle="248 files · 4.2 GB of 20 GB used"
        actions={
        <MagneticButton size="sm" onClick={() => toast({ title: 'Upload dialog', description: 'Select files to upload', variant: 'info' })}>
            <UploadCloudIcon className="h-3.5 w-3.5" /> Upload files
          </MagneticButton>
        } />
      

      <div className="grid gap-4 sm:grid-cols-3">
        <StatCard label="Images" value="214" icon={<ImageIcon className="h-4 w-4" />} accent="blue" />
        <StatCard label="Videos" value="34" icon={<VideoIcon className="h-4 w-4" />} accent="purple" />
        <StatCard label="Compressing" value="2" note="Optimised automatically on upload" accent="cyan" />
      </div>

      <div
        onDragOver={(e) => {
          e.preventDefault();
          setDragOver(true);
        }}
        onDragLeave={() => setDragOver(false)}
        onDrop={(e) => {
          e.preventDefault();
          setDragOver(false);
          toast({ title: 'Upload started', description: '2 files queued for compression', variant: 'success' });
        }}
        className={cn(
          'flex flex-col items-center justify-center rounded-3xl border-2 border-dashed px-6 py-10 text-center transition',
          dragOver ? 'border-electric bg-electric/5' : 'border-black/10 bg-white/50'
        )}>
        
        <UploadCloudIcon className="h-7 w-7 text-ink-faint" />
        <p className="mt-3 text-sm font-semibold text-ink">Drop images, videos or banners here</p>
        <p className="mt-1 text-xs text-ink-muted">Up to 40 MB per file · WebP conversion happens automatically</p>
      </div>

      <GlassCard className="flex flex-wrap items-center gap-3 p-4">
        <div className="relative min-w-[220px] flex-1">
          <SearchIcon className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-faint" />
          <label htmlFor="media-search" className="sr-only">
            Search media
          </label>
          <input
            id="media-search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search file names"
            className="h-10 w-full rounded-2xl border border-white/70 bg-white/70 pl-10 pr-4 text-sm text-ink outline-none focus:border-electric/60" />
          
        </div>
        <div className="flex flex-wrap gap-1.5">
          {folders.map((f) =>
          <button
            key={f}
            onClick={() => setFolder(f)}
            className={cn(
              'inline-flex items-center gap-1.5 rounded-2xl px-3.5 py-2 text-[13px] font-medium transition',
              folder === f ? 'bg-ink text-white' : 'border border-white/70 bg-white/60 text-ink-muted hover:bg-white hover:text-ink'
            )}>
            
              <FolderIcon className="h-3.5 w-3.5" /> {f}
            </button>
          )}
        </div>
      </GlassCard>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {files.map((f, i) =>
        <GlassCard key={f.id} hover className="overflow-hidden p-0">
            <div className="relative aspect-[4/3] bg-white/70">
              {f.type === 'video' ?
            <div className="flex h-full w-full items-center justify-center bg-ink text-white">
                  <VideoIcon className="h-8 w-8 text-white/70" />
                </div> :

            <img src={thumbs[i % thumbs.length]} alt="" className="h-full w-full object-cover" />
            }
              <span className="absolute left-3 top-3">
                <Badge tone={f.status === 'Compressed' ? 'emerald' : 'amber'}>{f.status}</Badge>
              </span>
            </div>
            <div className="p-4">
              <p className="truncate text-[13px] font-semibold text-ink">{f.name}</p>
              <p className="mt-0.5 text-[11px] text-ink-faint">
                {f.folder} · {f.size}
              </p>
              <div className="mt-3 flex gap-2">
                <button onClick={() => toast({ title: 'Preview', description: f.name, variant: 'info' })} className="text-[12px] font-semibold text-electric hover:underline">
                  Preview
                </button>
                <button onClick={() => toast({ title: 'Link copied', description: f.name, variant: 'success' })} className="text-[12px] font-semibold text-ink-muted hover:text-ink">
                  Copy link
                </button>
              </div>
            </div>
          </GlassCard>
        )}
      </div>
    </div>);

}