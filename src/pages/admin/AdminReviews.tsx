import { useState } from 'react';
import { CheckIcon, FlagIcon, PinIcon, ReplyIcon, XIcon } from 'lucide-react';
import { AdminHeader, StatCard } from '../../components/admin/AdminUI';
import { GlassCard } from '../../components/ui/Glass';
import { MagneticButton } from '../../components/ui/Button';
import { Badge, Rating, Tabs } from '../../components/ui/Primitives';
import { GlassModal } from '../../components/ui/Overlay';
import { TextArea } from '../../components/ui/Field';
import { useReviews } from '../../lib/hooks';
import { put } from '../../lib/api';
import { useStore } from '../../contexts/StoreContext';

export function AdminReviews() {
  const { toast } = useStore();
  const [tab, setTab] = useState('pending');
  const [replying, setReplying] = useState<any | null>(null);
  const [reply, setReply] = useState('');

  const { data, refetch } = useReviews({ status: tab !== 'all' ? tab : undefined });
  const reviews = data?.items || [];
  const pending = reviews.filter((r: any) => r.status === 'pending').length;
  const average = reviews.length ? (reviews.reduce((s: number, r: any) => s + r.rating, 0) / reviews.length).toFixed(1) : '0.0';

  const setStatus = async (id: string, status: string) => {
    try {
      await put(`/api/reviews/${id}`, { status });
      toast({ title: status === 'approved' ? 'Review approved' : 'Review rejected', variant: status === 'approved' ? 'success' : 'info' });
      refetch();
    } catch (e: any) {
      toast({ title: 'Error', description: e.message, variant: 'error' });
    }
  };

  const handleReply = async () => {
    if (!replying) return;
    try {
      await put(`/api/reviews/${replying.id}`, { reply });
      setReplying(null);
      toast({ title: 'Reply published', variant: 'success' });
      refetch();
    } catch (e: any) {
      toast({ title: 'Error', description: e.message, variant: 'error' });
    }
  };

  const handlePin = async (r: any) => {
    try {
      await put(`/api/reviews/${r.id}`, { pinned: !r.pinned });
      refetch();
    } catch (e: any) {
      toast({ title: 'Error', description: e.message, variant: 'error' });
    }
  };

  return (
    <div className="space-y-4">
      <AdminHeader title="Reviews" subtitle={`${pending} awaiting moderation`} />

      <div className="grid gap-4 sm:grid-cols-3">
        <StatCard label="Average rating" value={average} note={`${reviews.length} reviews shown`} accent="emerald" />
        <StatCard label="Awaiting moderation" value={`${pending}`} accent="purple" />
      </div>

      <Tabs
        tabs={[
          { id: 'pending', label: `Pending (${pending})` },
          { id: 'approved', label: 'Approved' },
          { id: 'rejected', label: 'Rejected' },
          { id: 'all', label: 'All' },
        ]}
        active={tab} onChange={setTab} className="max-w-lg"
      />

      <div className="space-y-3">
        {reviews.length === 0 && <GlassCard className="px-6 py-12 text-center text-sm text-ink-muted">Nothing in this queue.</GlassCard>}
        {reviews.map((r: any) => (
          <GlassCard key={r.id} hover className="p-5">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div className="flex items-start gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-ink text-[11px] font-semibold text-white">{r.avatar_initials}</span>
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <p className="text-[14px] font-semibold text-ink">{r.author}</p>
                    {r.pinned && <Badge tone="purple">Pinned</Badge>}
                    <Badge tone={r.status === 'approved' ? 'emerald' : r.status === 'pending' ? 'amber' : 'rose'}>{r.status}</Badge>
                  </div>
                  <p className="text-[11px] text-ink-faint">{r.date}</p>
                </div>
              </div>
              <Rating value={r.rating} />
            </div>
            <p className="mt-4 text-[14px] font-semibold text-ink">{r.title}</p>
            <p className="mt-1 text-sm leading-relaxed text-ink-muted">{r.body}</p>
            {r.reply && <p className="mt-3 rounded-2xl bg-white/70 p-3 text-xs text-ink-muted"><span className="font-semibold text-ink">Your reply:</span> {r.reply}</p>}
            <div className="mt-4 flex flex-wrap gap-2">
              {r.status !== 'approved' && <MagneticButton size="sm" onClick={() => setStatus(r.id, 'approved')}><CheckIcon className="h-3.5 w-3.5" /> Approve</MagneticButton>}
              {r.status !== 'rejected' && <MagneticButton variant="glass" size="sm" onClick={() => setStatus(r.id, 'rejected')}><XIcon className="h-3.5 w-3.5" /> Reject</MagneticButton>}
              <MagneticButton variant="glass" size="sm" onClick={() => { setReplying(r); setReply(r.reply ?? ''); }}><ReplyIcon className="h-3.5 w-3.5" /> Reply</MagneticButton>
              <MagneticButton variant="ghost" size="sm" onClick={() => handlePin(r)}><PinIcon className="h-3.5 w-3.5" /> {r.pinned ? 'Unpin' : 'Pin'}</MagneticButton>
              <MagneticButton variant="ghost" size="sm" onClick={() => toast({ title: 'Reported for abuse', variant: 'info' })}><FlagIcon className="h-3.5 w-3.5" /> Report</MagneticButton>
            </div>
          </GlassCard>
        ))}
      </div>

      <GlassModal
        open={!!replying} onClose={() => setReplying(null)} title="Reply publicly"
        footer={
          <div className="flex justify-end gap-2">
            <MagneticButton variant="glass" size="sm" onClick={() => setReplying(null)}>Cancel</MagneticButton>
            <MagneticButton size="sm" onClick={handleReply}>Publish reply</MagneticButton>
          </div>
        }
      >
        <TextArea label="Your reply" value={reply} onChange={setReply} rows={4} />
      </GlassModal>
    </div>
  );
}
