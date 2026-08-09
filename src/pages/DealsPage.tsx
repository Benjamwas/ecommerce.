import React, { useEffect, useState } from 'react';
import { FlameIcon } from 'lucide-react';
import { GlassCard, SectionHeading } from '../components/ui/Glass';
import { Reveal, Stagger, StaggerItem } from '../components/ui/Reveal';
import { Breadcrumbs, GradientBadge } from '../components/ui/Primitives';
import { ProductCard } from '../components/shop/ProductCard';
import { dealProducts } from '../data/products';
import { discounts } from '../data/commerce';
import { formatKES } from '../utils/format';

function useCountdown(target: Date) {
  const [now, setNow] = useState(Date.now());
  useEffect(() => {
    const t = window.setInterval(() => setNow(Date.now()), 1000);
    return () => window.clearInterval(t);
  }, []);
  const diff = Math.max(0, target.getTime() - now);
  return {
    hours: Math.floor(diff / 3_600_000),
    minutes: Math.floor(diff % 3_600_000 / 60_000),
    seconds: Math.floor(diff % 60_000 / 1000)
  };
}

export function DealsPage() {
  const target = React.useMemo(() => new Date(Date.now() + 47 * 3_600_000 + 12 * 60_000), []);
  const { hours, minutes, seconds } = useCountdown(target);
  const savings = dealProducts.reduce((sum, p) => sum + ((p.oldPrice ?? p.price) - p.price), 0);

  return (
    <div className="mx-auto w-full max-w-7xl px-4 py-6 sm:px-6">
      <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Deals' }]} />

      <Reveal kind="scale" className="mt-6">
        <GlassCard className="relative overflow-hidden p-8 sm:p-10">
          <div className="absolute -left-16 -top-20 h-64 w-64 rounded-full bg-[radial-gradient(circle,rgba(244,63,94,0.35),transparent_65%)] blur-2xl" />
          <div className="relative flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <GradientBadge className="mb-4">
                <FlameIcon className="h-3 w-3" /> Live flash sale
              </GradientBadge>
              <h1 className="font-display text-3xl font-semibold tracking-[-0.03em] text-ink sm:text-[2.6rem]">
                Save up to {formatKES(savings)} this week
              </h1>
              <p className="mt-3 max-w-lg text-[15px] leading-relaxed text-ink-muted">
                Discounts apply automatically in the bag. Stack the MPESA10 code on top when you pay with M-Pesa.
              </p>
            </div>
            <div className="flex gap-3">
              {[
              { label: 'Hours', value: hours },
              { label: 'Minutes', value: minutes },
              { label: 'Seconds', value: seconds }].
              map((unit) =>
              <div key={unit.label} className="w-[86px] rounded-3xl border border-white/70 bg-white/70 px-3 py-4 text-center backdrop-blur">
                  <p className="font-display text-2xl font-semibold tabular-nums tracking-[-0.03em] text-ink">
                    {String(unit.value).padStart(2, '0')}
                  </p>
                  <p className="mt-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-ink-faint">{unit.label}</p>
                </div>
              )}
            </div>
          </div>
        </GlassCard>
      </Reveal>

      <section className="mt-14">
        <Reveal>
          <SectionHeading eyebrow="Active codes" title="Coupons you can use right now" />
        </Reveal>
        <Stagger className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {discounts.
          filter((d) => d.status === 'active').
          map((d) =>
          <StaggerItem key={d.id}>
                <GlassCard hover className="h-full p-5">
                  <p className="font-display text-lg font-semibold tracking-[-0.02em] text-ink">{d.code}</p>
                  <p className="mt-1 text-sm text-ink-muted">{d.value}</p>
                  <p className="mt-4 text-[11px] uppercase tracking-[0.12em] text-ink-faint">{d.scope}</p>
                  <p className="mt-1 text-[11px] text-ink-faint">Expires {d.expires}</p>
                </GlassCard>
              </StaggerItem>
          )}
        </Stagger>
      </section>

      <section className="mt-14">
        <Reveal>
          <SectionHeading eyebrow="Reduced" title="Everything on sale" subtitle={`${dealProducts.length} products discounted`} />
        </Reveal>
        <Stagger className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {dealProducts.map((p) =>
          <StaggerItem key={p.id} className="h-full">
              <ProductCard product={p} />
            </StaggerItem>
          )}
        </Stagger>
      </section>
    </div>);

}