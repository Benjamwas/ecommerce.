import React, { useState } from 'react';
import { BellIcon, MailIcon, MessageSquareIcon, PackageIcon, TagIcon } from 'lucide-react';
import { GlassCard } from '../../components/ui/Glass';
import { Switch } from '../../components/ui/Field';
import { Badge } from '../../components/ui/Primitives';
import { notifications } from '../../data/commerce';
import { useStore } from '../../contexts/StoreContext';

export function AccountNotifications() {
  const { toast } = useStore();
  const [prefs, setPrefs] = useState({ push: true, email: true, sms: true, promos: false });

  const set = (key: keyof typeof prefs) => (v: boolean) => {
    setPrefs((p) => ({ ...p, [key]: v }));
    toast({ title: v ? 'Notifications enabled' : 'Notifications turned off', variant: 'info' });
  };

  return (
    <div className="space-y-4">
      <GlassCard className="p-6">
        <h2 className="font-display text-base font-semibold tracking-[-0.02em] text-ink">How we reach you</h2>
        <div className="mt-5 space-y-4">
          {[
          { key: 'push' as const, icon: <BellIcon className="h-4 w-4 text-electric" />, title: 'Push notifications', body: 'Delivery updates the moment they happen' },
          { key: 'email' as const, icon: <MailIcon className="h-4 w-4 text-grape" />, title: 'Email', body: 'Receipts, invoices and order summaries' },
          { key: 'sms' as const, icon: <MessageSquareIcon className="h-4 w-4 text-emerald2" />, title: 'SMS', body: 'M-Pesa confirmations and rider arrival alerts' },
          { key: 'promos' as const, icon: <TagIcon className="h-4 w-4 text-aqua" />, title: 'Promotions', body: 'Flash sales, member pricing and early drops' }].
          map((row) =>
          <div key={row.key} className="flex items-center justify-between gap-4 rounded-3xl border border-white/70 bg-white/55 p-4">
              <div className="flex items-start gap-3">
                <span className="mt-0.5">{row.icon}</span>
                <div>
                  <p className="text-[14px] font-semibold text-ink">{row.title}</p>
                  <p className="mt-0.5 text-xs text-ink-muted">{row.body}</p>
                </div>
              </div>
              <Switch checked={prefs[row.key]} onChange={set(row.key)} label="" ariaLabel={row.title} />
            </div>
          )}
        </div>
      </GlassCard>

      <GlassCard className="p-6">
        <h2 className="font-display text-base font-semibold tracking-[-0.02em] text-ink">Recent activity</h2>
        <ul className="mt-4 divide-y divide-black/5">
          {notifications.map((n) =>
          <li key={n.id} className="flex items-start gap-3 py-4">
              <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-2xl bg-white shadow-soft">
                <PackageIcon className="h-4 w-4 text-ink-muted" />
              </span>
              <div className="min-w-0 flex-1">
                <p className="text-[13.5px] font-semibold text-ink">{n.title}</p>
                <p className="mt-0.5 text-xs text-ink-muted">{n.body}</p>
              </div>
              <div className="flex shrink-0 items-center gap-2">
                {n.unread && <Badge tone="blue">New</Badge>}
                <span className="text-[11px] text-ink-faint">{n.time}</span>
              </div>
            </li>
          )}
        </ul>
      </GlassCard>
    </div>);

}