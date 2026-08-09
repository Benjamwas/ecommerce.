import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRightIcon, GiftIcon, PackageIcon, SparklesIcon } from 'lucide-react';
import { GlassCard } from '../../components/ui/Glass';
import { Field } from '../../components/ui/Field';
import { MagneticButton } from '../../components/ui/Button';
import { Badge, ProgressBar } from '../../components/ui/Primitives';
import { customers, orders } from '../../data/commerce';
import { useStore } from '../../contexts/StoreContext';
import { formatKES } from '../../utils/format';

export function AccountProfile() {
  const me = customers[0];
  const { toast } = useStore();
  const [name, setName] = useState(me.name);
  const [email, setEmail] = useState(me.email);
  const [phone, setPhone] = useState(me.phone);

  return (
    <div className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-3">
        {[
        { icon: <PackageIcon className="h-4 w-4 text-electric" />, k: 'Open orders', v: '2', note: '1 out for delivery' },
        { icon: <GiftIcon className="h-4 w-4 text-grape" />, k: 'Loyalty points', v: me.loyalty.toLocaleString(), note: 'KSh 5,124 in credit' },
        { icon: <SparklesIcon className="h-4 w-4 text-emerald2" />, k: 'Tier', v: me.tier, note: '876 points to Diamond' }].
        map((s) =>
        <GlassCard key={s.k} hover className="p-5">
            {s.icon}
            <p className="mt-3 text-[10px] font-semibold uppercase tracking-[0.12em] text-ink-faint">{s.k}</p>
            <p className="mt-1 font-display text-xl font-semibold tracking-[-0.02em] text-ink">{s.v}</p>
            <p className="mt-0.5 text-[11px] text-ink-faint">{s.note}</p>
          </GlassCard>
        )}
      </div>

      <GlassCard className="p-6">
        <div className="flex items-center justify-between">
          <h2 className="font-display text-base font-semibold tracking-[-0.02em] text-ink">Aurea Circle progress</h2>
          <Badge tone="purple">{me.tier}</Badge>
        </div>
        <p className="mt-2 text-sm text-ink-muted">Spend KSh 87,600 more this year to unlock Diamond: free express delivery on everything.</p>
        <div className="mt-4">
          <ProgressBar value={78} tone="blue" />
        </div>
      </GlassCard>

      <GlassCard className="p-6">
        <h2 className="font-display text-base font-semibold tracking-[-0.02em] text-ink">Personal details</h2>
        <form
          className="mt-5 space-y-4"
          onSubmit={(e) => {
            e.preventDefault();
            toast({ title: 'Profile updated', variant: 'success' });
          }}>
          
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="Full name" value={name} onChange={setName} />
            <Field label="Email" type="email" value={email} onChange={setEmail} />
          </div>
          <Field label="Phone" value={phone} onChange={setPhone} inputMode="tel" hint="Used for M-Pesa and delivery updates" />
          <MagneticButton type="submit">Save changes</MagneticButton>
        </form>
      </GlassCard>

      <GlassCard className="p-6">
        <div className="flex items-center justify-between">
          <h2 className="font-display text-base font-semibold tracking-[-0.02em] text-ink">Recent orders</h2>
          <Link to="/account/orders" className="inline-flex items-center gap-1 text-sm font-semibold text-electric hover:underline">
            View all <ArrowRightIcon className="h-3.5 w-3.5" />
          </Link>
        </div>
        <ul className="mt-4 divide-y divide-black/5">
          {orders.slice(0, 3).map((o) =>
          <li key={o.id} className="flex flex-wrap items-center gap-3 py-3.5">
              <img src={o.items[0].image} alt="" className="h-12 w-12 rounded-xl object-cover" />
              <div className="min-w-0 flex-1">
                <p className="text-[13px] font-semibold text-ink">{o.id}</p>
                <p className="text-[11px] text-ink-faint">
                  {o.date} · {o.items.length} item{o.items.length > 1 ? 's' : ''}
                </p>
              </div>
              <Badge tone={o.stage === 'Delivered' ? 'emerald' : 'blue'}>{o.stage}</Badge>
              <span className="text-[13px] font-semibold text-ink">{formatKES(o.total)}</span>
            </li>
          )}
        </ul>
      </GlassCard>
    </div>);

}