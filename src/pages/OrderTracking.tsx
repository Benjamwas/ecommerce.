import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { CheckIcon, MapPinIcon, PackageIcon, PhoneIcon, SearchIcon, TruckIcon } from 'lucide-react';
import { orders } from '../data/commerce';
import { OrderStage } from '../types';
import { GlassCard, SectionHeading } from '../components/ui/Glass';
import { MagneticButton } from '../components/ui/Button';
import { Badge, Breadcrumbs } from '../components/ui/Primitives';
import { Reveal } from '../components/ui/Reveal';
import { cn, formatKES } from '../utils/format';

const stages: OrderStage[] = ['Order Received', 'Payment Confirmed', 'Processing', 'Packed', 'Shipped', 'Out for Delivery', 'Delivered'];

const stageTimes: Record<OrderStage, string> = {
  'Order Received': '4 Aug · 09:12',
  'Payment Confirmed': '4 Aug · 09:12',
  Processing: '4 Aug · 10:40',
  Packed: '4 Aug · 13:05',
  Shipped: '5 Aug · 07:30',
  'Out for Delivery': '6 Aug · 08:15',
  Delivered: 'Expected today, 18:00'
};

export function OrderTracking() {
  const [query, setQuery] = useState('ORD-48120');
  const [order, setOrder] = useState(orders[0]);
  const [notFound, setNotFound] = useState(false);

  const search = (e: React.FormEvent) => {
    e.preventDefault();
    const found = orders.find((o) => o.id.toLowerCase() === query.trim().toLowerCase() || o.tracking.toLowerCase() === query.trim().toLowerCase());
    setNotFound(!found);
    if (found) setOrder(found);
  };

  const currentIndex = stages.indexOf(order.stage);

  return (
    <div className="mx-auto w-full max-w-7xl px-4 py-6 sm:px-6">
      <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Track order' }]} />
      <div className="mt-6">
        <Reveal>
          <SectionHeading eyebrow="Tracking" title="Where is my order?" subtitle="Enter an order number or tracking code — no account needed." />
        </Reveal>
      </div>

      <Reveal className="mt-8">
        <GlassCard className="p-5">
          <form onSubmit={search} className="flex flex-wrap gap-3">
            <label htmlFor="track-query" className="sr-only">
              Order or tracking number
            </label>
            <div className="relative flex-1 min-w-[240px]">
              <SearchIcon className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-faint" />
              <input
                id="track-query"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="ORD-48120 or AX7729KE"
                className="h-12 w-full rounded-2xl border border-white/70 bg-white/75 pl-11 pr-4 text-sm text-ink outline-none transition focus:border-electric/60 focus:shadow-glow" />
              
            </div>
            <MagneticButton type="submit" size="md">
              Track order
            </MagneticButton>
          </form>
          {notFound && <p className="mt-3 text-sm text-rose-500">No order matches that reference. Try ORD-48119 or ORD-48108.</p>}
        </GlassCard>
      </Reveal>

      <div className="mt-6 grid gap-4 lg:grid-cols-[1.5fr_1fr] lg:items-start">
        <Reveal>
          <GlassCard className="p-6 sm:p-8">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-ink-faint">Order {order.id}</p>
                <h2 className="mt-2 font-display text-2xl font-semibold tracking-[-0.03em] text-ink">{order.stage}</h2>
                <p className="mt-1.5 text-sm text-ink-muted">{order.eta}</p>
              </div>
              <Badge tone={order.stage === 'Delivered' ? 'emerald' : 'blue'}>{order.paymentStatus === 'paid' ? 'Paid' : order.paymentStatus}</Badge>
            </div>

            <ol className="mt-8 space-y-1">
              {stages.map((stage, i) => {
                const done = i <= currentIndex;
                const current = i === currentIndex;
                return (
                  <li key={stage} className="flex gap-4">
                    <div className="flex flex-col items-center">
                      <motion.span
                        initial={{ scale: 0.7, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        transition={{ delay: i * 0.06 }}
                        className={cn(
                          'flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-[11px] font-semibold',
                          done ? 'bg-emerald2 text-white' : 'bg-black/[0.06] text-ink-faint',
                          current && 'ring-4 ring-emerald2/20'
                        )}>
                        
                        {done ? <CheckIcon className="h-4 w-4" strokeWidth={3} /> : i + 1}
                      </motion.span>
                      {i < stages.length - 1 &&
                      <span className={cn('my-1 w-0.5 flex-1 rounded-full', i < currentIndex ? 'bg-emerald2' : 'bg-black/[0.08]')} />
                      }
                    </div>
                    <div className={cn('pb-5', i === stages.length - 1 && 'pb-0')}>
                      <p className={cn('text-[14px] font-semibold', done ? 'text-ink' : 'text-ink-faint')}>{stage}</p>
                      <p className="mt-0.5 text-xs text-ink-faint">{stageTimes[stage]}</p>
                      {current &&
                      <p className="mt-2 rounded-2xl bg-emerald2/8 px-3 py-2 text-xs font-medium text-[#07845c]">
                          Rider Kevin M. is 4 stops away · +254 700 400 900
                        </p>
                      }
                    </div>
                  </li>);

              })}
            </ol>
          </GlassCard>
        </Reveal>

        <div className="space-y-4">
          <Reveal delay={0.06}>
            <GlassCard className="p-6">
              <h3 className="font-display text-base font-semibold tracking-[-0.02em] text-ink">Live status</h3>
              <div className="mt-4 space-y-3">
                {[
                { icon: <TruckIcon className="h-4 w-4 text-electric" />, k: 'Tracking number', v: order.tracking },
                { icon: <PackageIcon className="h-4 w-4 text-grape" />, k: 'Items', v: `${order.items.length} product${order.items.length > 1 ? 's' : ''}` },
                { icon: <MapPinIcon className="h-4 w-4 text-aqua" />, k: 'Delivering to', v: order.address },
                { icon: <PhoneIcon className="h-4 w-4 text-emerald2" />, k: 'Paid with', v: order.payment }].
                map((row) =>
                <div key={row.k} className="flex items-start gap-3 rounded-2xl border border-white/70 bg-white/55 p-3.5">
                    <span className="mt-0.5">{row.icon}</span>
                    <div>
                      <p className="text-[10px] font-semibold uppercase tracking-[0.12em] text-ink-faint">{row.k}</p>
                      <p className="mt-0.5 text-[13px] font-medium text-ink">{row.v}</p>
                    </div>
                  </div>
                )}
              </div>
            </GlassCard>
          </Reveal>

          <Reveal delay={0.12}>
            <GlassCard className="p-6">
              <h3 className="font-display text-base font-semibold tracking-[-0.02em] text-ink">In this order</h3>
              <ul className="mt-4 space-y-3">
                {order.items.map((item) =>
                <li key={item.name} className="flex items-center gap-3">
                    <img src={item.image} alt="" className="h-12 w-12 rounded-xl object-cover" />
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-[13px] font-semibold text-ink">{item.name}</p>
                      <p className="text-[11px] text-ink-faint">Qty {item.qty}</p>
                    </div>
                    <span className="text-[13px] font-medium text-ink">{formatKES(item.price * item.qty)}</span>
                  </li>
                )}
              </ul>
              <div className="mt-4 flex items-baseline justify-between border-t border-white/60 pt-4">
                <span className="text-sm text-ink-muted">Order total</span>
                <span className="font-display text-lg font-semibold text-ink">{formatKES(order.total)}</span>
              </div>
            </GlassCard>
          </Reveal>
        </div>
      </div>
    </div>);

}