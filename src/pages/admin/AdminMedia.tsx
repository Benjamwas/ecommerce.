import { useState } from 'react';
import { FolderIcon, ImageIcon, SearchIcon, UploadCloudIcon, VideoIcon } from 'lucide-react';
import { AdminHeader, StatCard } from '../../components/admin/AdminUI';
import { GlassCard } from '../../components/ui/Glass';
import { MagneticButton } from '../../components/ui/Button';
import { Badge } from '../../components/ui/Primitives';
import { useMedia } from '../../lib/hooks';
import { useStore } from '../../contexts/StoreContext';
import { cn } from '../../utils/format';

const folders = ['All files', 'Products', 'Hero backgrounds', 'Promotions', 'Collections'];

export function AdminMedia() {
  const { toast } = useStore();
  const [folder, setFolder] = useState('All files');
  const [query, setQuery] = useState('');
  const [dragOver, setDragOver] = useState(false);

  const { data } = useMedia();
  const files = (data?.items || []).filter((f: any) => (folder === 'All files' || f.folder === folder) && (!query || f.name.toLowerCase().includes(query.toLowerCase())));

  return (
    <div className="space-y-4">
      <AdminHeader
        title="Media library"
        subtitle={`${data?.total || 0} files`}
        actions={
          <MagneticButton size="sm" onClick={() => toast({ title: 'Upload dialog', description: 'Select files to upload', variant: 'info' })}>
            <UploadCloudIcon className="h-3.5 w-3.5" /> Upload files
          </MagneticButton>
        }
      />

      <div className="grid gap-4 sm:grid-cols-3">
        <StatCard label="Total files" value={String(data?.total || 0)} icon={<ImageIcon className="h-4 w-4" />} accent="blue" />
      </div>

      <div
        onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
        onDragLeave={() => setDragOver(false)}
        onDrop={(e) => { e.preventDefault(); setDragOver(false); toast({ title: 'Upload started', variant: 'success' }); }}
        className={cn('flex flex-col items-center justify-center rounded-3xl border-2 border-dashed px-6 py-10 text-center transition', dragOver ? 'border-electric bg-electric/5' : 'border-black/10 bg-white/50')}
      >
        <UploadCloudIcon className="h-7 w-7 text-ink-faint" />
        <p className="mt-3 text-sm font-semibold text-ink">Drop images, videos or banners here</p>
        <p className="mt-1 text-xs text-ink-muted">Up to 40 MB per file</p>
      </div>

      <GlassCard className="flex flex-wrap items-center gap-3 p-4">
        <div className="relative min-w-[220px] flex-1">
          <SearchIcon className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-faint" />
          <label htmlFor="media-search" className="sr-only">Search media</label>
          <input id="media-search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search file names"
            className="h-10 w-full rounded-2xl border border-white/70 bg-white/70 pl-10 pr-4 text-sm text-ink outline-none focus:border-electric/60" />
        </div>
        <div className="flex flex-wrap gap-1.5">
          {folders.map((f) => (
            <button key={f} onClick={() => setFolder(f)} className={cn('inline-flex items-center gap-1.5 rounded-2xl px-3.5 py-2 text-[13px] font-medium transition', folder === f ? 'bg-ink text-white' : 'border border-white/70 bg-white/60 text-ink-muted hover:bg-white hover:text-ink')}>
              <FolderIcon className="h-3.5 w-3.5" /> {f}
            </button>
          ))}
        </div>
      </GlassCard>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {files.map((f: any) => (
          <GlassCard key={f.id} hover className="overflow-hidden p-0">
            <div className="relative aspect-[4/3] bg-white/70">
              {f.type === 'video' ? (
                <div className="flex h-full w-full items-center justify-center bg-ink text-white"><VideoIcon className="h-8 w-8 text-white/70" /></div>
              ) : (
                <div className="flex h-full w-full items-center justify-center bg-white/50"><ImageIcon className="h-8 w-8 text-ink-faint" /></div>
              )}
              <span className="absolute left-3 top-3">
                <Badge tone={f.status === 'Compressed' ? 'emerald' : 'amber'}>{f.status}</Badge>
              </span>
            </div>
            <div className="p-4">
              <p className="truncate text-[13px] font-semibold text-ink">{f.name}</p>
              <p className="mt-0.5 text-[11px] text-ink-faint">{f.folder} · {f.size}</p>
              <div className="mt-3 flex gap-2">
                <button onClick={() => toast({ title: 'Preview', description: f.name, variant: 'info' })} className="text-[12px] font-semibold text-electric hover:underline">Preview</button>
                <button onClick={() => toast({ title: 'Link copied', description: f.name, variant: 'success' })} className="text-[12px] font-semibold text-ink-muted hover:text-ink">Copy link</button>
              </div>
            </div>
          </GlassCard>
        ))}
      </div>
    </div>
  );
}
