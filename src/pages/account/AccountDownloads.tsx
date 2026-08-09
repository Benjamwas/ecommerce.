import React from 'react';
import { DownloadIcon, FileTextIcon, ShieldCheckIcon } from 'lucide-react';
import { GlassCard } from '../../components/ui/Glass';
import { MagneticButton } from '../../components/ui/Button';
import { Badge } from '../../components/ui/Primitives';
import { useStore } from '../../contexts/StoreContext';

const files = [
{ id: 'f1', name: 'Invoice · ORD-48120', kind: 'PDF', size: '82 KB', date: '4 Aug 2026', tone: 'blue' as const },
{ id: 'f2', name: 'Invoice · ORD-48119', kind: 'PDF', size: '78 KB', date: '3 Aug 2026', tone: 'blue' as const },
{ id: 'f3', name: 'Warranty · Aurora Pro Titanium', kind: 'PDF', size: '340 KB', date: '3 Aug 2026', tone: 'emerald' as const },
{ id: 'f4', name: 'Halo Studio user manual', kind: 'PDF', size: '1.2 MB', date: '30 Jul 2026', tone: 'neutral' as const },
{ id: 'f5', name: 'Aurea Circle statement · July', kind: 'CSV', size: '14 KB', date: '1 Aug 2026', tone: 'purple' as const }];


export function AccountDownloads() {
  const { toast } = useStore();

  return (
    <div className="space-y-4">
      <GlassCard className="flex flex-wrap items-center justify-between gap-3 p-5">
        <div>
          <h2 className="font-display text-base font-semibold tracking-[-0.02em] text-ink">Downloads</h2>
          <p className="mt-0.5 text-sm text-ink-muted">Invoices, warranties and manuals for everything you own</p>
        </div>
        <MagneticButton variant="glass" size="sm" onClick={() => toast({ title: 'Archive prepared', description: 'aurea-documents.zip', variant: 'success' })}>
          Download all
        </MagneticButton>
      </GlassCard>

      <GlassCard className="p-2">
        <ul className="divide-y divide-black/5">
          {files.map((f) =>
          <li key={f.id} className="flex flex-wrap items-center gap-3 px-4 py-4">
              <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-white shadow-soft">
                {f.tone === 'emerald' ? <ShieldCheckIcon className="h-4 w-4 text-emerald2" /> : <FileTextIcon className="h-4 w-4 text-ink-muted" />}
              </span>
              <div className="min-w-0 flex-1">
                <p className="truncate text-[13.5px] font-semibold text-ink">{f.name}</p>
                <p className="text-[11px] text-ink-faint">
                  {f.kind} · {f.size} · {f.date}
                </p>
              </div>
              <Badge tone={f.tone}>{f.kind}</Badge>
              <button
              onClick={() => toast({ title: 'Download started', description: f.name, variant: 'success' })}
              aria-label={`Download ${f.name}`}
              className="rounded-xl p-2 text-ink-muted transition hover:bg-white hover:text-ink">
              
                <DownloadIcon className="h-4 w-4" />
              </button>
            </li>
          )}
        </ul>
      </GlassCard>
    </div>);

}