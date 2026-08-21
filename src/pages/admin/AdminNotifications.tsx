import { useState } from 'react';
import { BellIcon, MailIcon, MessageSquareIcon, SendIcon } from 'lucide-react';
import { AdminHeader, StatCard } from '../../components/admin/AdminUI';
import { GlassCard } from '../../components/ui/Glass';
import { MagneticButton } from '../../components/ui/Button';
import { Tabs } from '../../components/ui/Primitives';
import { Field, Select, Switch, TextArea } from '../../components/ui/Field';
import { useStore } from '../../contexts/StoreContext';

export function AdminNotifications() {
  const { toast } = useStore();
  const [tab, setTab] = useState('activity');
  const [channels, setChannels] = useState({ push: true, email: true, sms: true, lowStock: true, promos: false });
  const [campaign, setCampaign] = useState({ title: '', body: '', audience: 'all' });

  return (
    <div className="space-y-4">
      <AdminHeader title="Notifications" subtitle="Order updates, promotions and inventory alerts" />

      <div className="grid gap-4 sm:grid-cols-3">
        <StatCard label="Sent this week" value="0" icon={<BellIcon className="h-4 w-4" />} accent="blue" />
        <StatCard label="Email open rate" value="0%" icon={<MailIcon className="h-4 w-4" />} accent="purple" />
        <StatCard label="SMS delivery rate" value="0%" icon={<MessageSquareIcon className="h-4 w-4" />} accent="emerald" />
      </div>

      <Tabs tabs={[{ id: 'activity', label: 'Activity' }, { id: 'channels', label: 'Channels' }, { id: 'campaign', label: 'Send a campaign' }]} active={tab} onChange={setTab} className="max-w-lg" />

      {tab === 'activity' && (
        <GlassCard className="p-2">
          <ul className="divide-y divide-black/5">
            <li className="px-4 py-8 text-center text-sm text-ink-muted">No notifications yet. They will appear here when orders and inventory events occur.</li>
          </ul>
        </GlassCard>
      )}

      {tab === 'channels' && (
        <GlassCard className="p-6">
          <h2 className="font-display text-base font-semibold tracking-[-0.02em] text-ink">Channel settings</h2>
          <div className="mt-5 space-y-4">
            <Switch checked={channels.push} onChange={(v) => setChannels((c) => ({ ...c, push: v }))} label="Push notifications for order updates" />
            <Switch checked={channels.email} onChange={(v) => setChannels((c) => ({ ...c, email: v }))} label="Transactional email (receipts, invoices)" />
            <Switch checked={channels.sms} onChange={(v) => setChannels((c) => ({ ...c, sms: v }))} label="SMS via Africa's Talking" />
            <Switch checked={channels.lowStock} onChange={(v) => setChannels((c) => ({ ...c, lowStock: v }))} label="Low inventory alerts to the ops team" />
            <Switch checked={channels.promos} onChange={(v) => setChannels((c) => ({ ...c, promos: v }))} label="Promotional broadcasts" />
          </div>
          <MagneticButton size="sm" className="mt-6" onClick={() => toast({ title: 'Channel settings saved', variant: 'success' })}>Save settings</MagneticButton>
        </GlassCard>
      )}

      {tab === 'campaign' && (
        <GlassCard className="p-6">
          <h2 className="font-display text-base font-semibold tracking-[-0.02em] text-ink">Send a campaign</h2>
          <div className="mt-5 space-y-4">
            <Field label="Headline" value={campaign.title} onChange={(v) => setCampaign((c) => ({ ...c, title: v }))} placeholder="Flash sale ends tonight" />
            <TextArea label="Message" value={campaign.body} onChange={(v) => setCampaign((c) => ({ ...c, body: v }))} rows={4} />
            <Select label="Audience" value={campaign.audience} onChange={(v) => setCampaign((c) => ({ ...c, audience: v }))}
              options={[{ label: 'All opted-in customers', value: 'all' }, { label: 'Gold and Platinum tiers', value: 'tiers' }, { label: 'Lapsed 90+ days', value: 'lapsed' }]} />
            <MagneticButton size="sm" onClick={() => toast({ title: 'Campaign queued', variant: 'success' })}>
              <SendIcon className="h-3.5 w-3.5" /> Queue campaign
            </MagneticButton>
          </div>
        </GlassCard>
      )}
    </div>
  );
}
