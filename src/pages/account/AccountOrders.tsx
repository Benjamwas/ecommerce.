import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { DownloadIcon, PackageIcon } from 'lucide-react';
import { GlassCard } from '../../components/ui/Glass';
import { Badge, Tabs } from '../../components/ui/Primitives';
import { MagneticButton } from '../../components/ui/Button';
import { EmptyState } from '../../components/ui/Feedback';
import { orders } from '../../data/commerce';
import { formatKES } from '../../utils/format';
import { useStore } from '../../contexts/StoreContext';

export function AccountOrders() {
  const [tab, setTab] = useState('all');
  const { toast } = useStore();

  const filtered = orders.filter((o) => {
    if (tab === 'open') return o.stage !== 'Delivered';
    if (tab === 'delivered') return o.stage === 'Delivered';
    return true;
  });

  return (
    <div className="space-y-4">
      <Tabs
        tabs={[
        { id: 'all', label: `All (${orders.length})` },
        { id: 'open', label: 'In progress' },
        { id: 'delivered', label: 'Delivered' }]
        }
        active={tab}
        onChange={setTab}
        className="max-w-md" />
      

      {filtered.length === 0 ?
      <EmptyState icon={<PackageIcon className="h-6 w-6" />} title="No orders here" description="Orders in this state will appear here." /> :

      filtered.map((o) =>
      <GlassCard key={o.id} hover className="p-5">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <p className="font-display text-[15px] font-semibold text-ink">{o.id}</p>
                <p className="mt-0.5 text-xs text-ink-faint">
                  Placed {o.date} · {o.payment} · {o.tracking}
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <Badge tone={o.stage === 'Delivered' ? 'emerald' : o.paymentStatus === 'failed' ? 'rose' : 'blue'}>{o.stage}</Badge>
                <span className="font-display text-[15px] font-semibold text-ink">{formatKES(o.total)}</span>
              </div>
            </div>

            <ul className="mt-4 flex flex-wrap gap-3">
              {o.items.map((item) =>
          <li key={item.name} className="flex items-center gap-2.5 rounded-2xl border border-white/70 bg-white/55 p-2 pr-4">
                  <img src={item.image} alt="" className="h-11 w-11 rounded-xl object-cover" />
                  <div>
                    <p className="text-[12px] font-semibold text-ink">{item.name}</p>
                    <p className="text-[11px] text-ink-faint">
                      Qty {item.qty} · {formatKES(item.price)}
                    </p>
                  </div>
                </li>
          )}
            </ul>

            <div className="mt-4 flex flex-wrap gap-2">
              <MagneticButton to="/track" variant="glass" size="sm">
                Track order
              </MagneticButton>
              <MagneticButton variant="ghost" size="sm" onClick={() => toast({ title: 'Invoice downloaded', description: `${o.id}.pdf`, variant: 'success' })}>
                <DownloadIcon className="h-3.5 w-3.5" /> Invoice
              </MagneticButton>
              {o.stage === 'Delivered' &&
          <Link to="/account/returns" className="inline-flex h-9 items-center rounded-xl px-4 text-[13px] font-medium text-ink-muted hover:text-ink">
                  Start a return
                </Link>
          }
            </div>
          </GlassCard>
      )
      }
    </div>);

}