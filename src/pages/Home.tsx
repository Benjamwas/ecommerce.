import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRightIcon, FlameIcon, QuoteIcon, SparklesIcon } from 'lucide-react';
import { Hero } from '../components/home/Hero';
import { GlassCard, SectionHeading } from '../components/ui/Glass';
import { Reveal, Stagger, StaggerItem } from '../components/ui/Reveal';
import { MagneticButton } from '../components/ui/Button';
import { Badge, GradientBadge } from '../components/ui/Primitives';
import { ProductCard } from '../components/shop/ProductCard';
import { categories } from '../data/categories';
import { dealProducts, featuredProducts, newArrivals } from '../data/products';
import { discountPercent, formatKES } from '../utils/format';

const testimonials = [
{
  name: 'Amina Wanjiru',
  role: 'Nairobi · 24 orders',
  quote: 'Ordered at 9pm, the rider was at my gate by lunch. The M-Pesa flow is the fastest checkout I have used.'
},
{
  name: 'Brian Otieno',
  role: 'Mombasa · 11 orders',
  quote: 'Packaging feels like unboxing a gift. The Aurora Pro arrived sealed, charged and perfectly protected.'
},
{
  name: 'Cynthia Kilonzo',
  role: 'Kisumu · 8 orders',
  quote: 'Returns took one message. No forms, no arguing. That is why I keep coming back here.'
}];


export function Home() {
  return (
    <div className="w-full">
      <Hero />

      {/* Trust marquee */}
      <div className="mt-20 overflow-hidden border-y border-white/60 bg-white/40 py-4 backdrop-blur">
        <div className="flex w-max animate-marquee gap-14 px-6">
          {[...Array(2)].map((_, dup) =>
          <div key={dup} className="flex shrink-0 gap-14">
              {['Nimbus', 'Halo Audio', 'Kova', 'Meridian', 'Atlas', 'Form', 'Lumen', 'Studio Nord', 'Vista'].map((brand) =>
            <span key={`${dup}-${brand}`} className="font-display text-lg font-medium tracking-[-0.02em] text-ink-faint">
                  {brand}
                </span>
            )}
            </div>
          )}
        </div>
      </div>

      {/* Featured categories */}
      <section className="mx-auto w-full max-w-7xl px-4 py-20 sm:px-6">
        <Reveal>
          <SectionHeading
            eyebrow="Browse"
            title="Shop by category"
            subtitle="Eight edits, each curated down to the pieces that earn their place."
            action={
            <MagneticButton to="/categories" variant="glass" size="sm">
                All categories <ArrowRightIcon className="h-3.5 w-3.5" />
              </MagneticButton>
            } />
          
        </Reveal>

        <Stagger className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
          {categories.map((c) =>
          <StaggerItem key={c.id}>
              <Link to={`/shop?category=${c.slug}`} data-cursor="grow" className="block h-full">
                <GlassCard hover className="group relative h-full overflow-hidden p-0">
                  <div className="relative aspect-[4/3] overflow-hidden">
                    <img
                    src={c.image}
                    alt={c.name}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110" />
                  
                    <div className={`absolute inset-0 bg-gradient-to-tr ${c.accent} opacity-25 transition-opacity duration-500 group-hover:opacity-45`} />
                  </div>
                  <div className="p-4">
                    <h3 className="font-display text-[15px] font-semibold tracking-[-0.01em] text-ink">{c.name}</h3>
                    <p className="mt-0.5 text-xs text-ink-muted">{c.blurb}</p>
                    <p className="mt-2.5 text-[11px] font-semibold uppercase tracking-[0.1em] text-ink-faint">{c.count} items</p>
                  </div>
                </GlassCard>
              </Link>
            </StaggerItem>
          )}
        </Stagger>
      </section>

      {/* Featured products */}
      <section className="mx-auto w-full max-w-7xl px-4 pb-20 sm:px-6">
        <Reveal>
          <SectionHeading
            eyebrow="Featured"
            title="The pieces everyone is talking about"
            subtitle="Top rated across 12,400 verified reviews this season."
            action={
            <MagneticButton to="/shop" variant="glass" size="sm">
                Shop all <ArrowRightIcon className="h-3.5 w-3.5" />
              </MagneticButton>
            } />
          
        </Reveal>
        <Stagger className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {featuredProducts.slice(0, 8).map((p) =>
          <StaggerItem key={p.id} className="h-full">
              <ProductCard product={p} />
            </StaggerItem>
          )}
        </Stagger>
      </section>

      {/* Flash sale spotlight */}
      <section className="mx-auto w-full max-w-7xl px-4 pb-20 sm:px-6">
        <Reveal kind="scale">
          <GlassCard className="relative overflow-hidden p-8 sm:p-12">
            <div className="absolute -right-20 -top-24 h-72 w-72 rounded-full bg-[radial-gradient(circle,rgba(124,92,255,0.4),transparent_65%)] blur-2xl" />
            <div className="relative grid gap-10 lg:grid-cols-[1fr_1.1fr] lg:items-center">
              <div>
                <GradientBadge className="mb-5">
                  <FlameIcon className="h-3 w-3" /> Flash sale · ends in 2 days
                </GradientBadge>
                <h2 className="font-display text-3xl font-semibold tracking-[-0.03em] text-ink sm:text-[2.6rem] text-balance">
                  Up to 25% off electronics with code FLASH48
                </h2>
                <p className="mt-4 max-w-md text-[15px] leading-relaxed text-ink-muted">
                  Applies automatically at checkout on the season's most wanted audio, wearables and cameras. 612 of 800 codes
                  already claimed.
                </p>
                <div className="mt-7 flex flex-wrap gap-3">
                  <MagneticButton to="/deals" size="lg">
                    Shop the sale
                  </MagneticButton>
                  <MagneticButton to="/shop" variant="glass" size="lg">
                    Browse everything
                  </MagneticButton>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                {dealProducts.slice(0, 6).map((p, i) => {
                  const off = discountPercent(p.price, p.oldPrice);
                  return (
                    <motion.div
                      key={p.id}
                      animate={{ y: [0, i % 2 === 0 ? -8 : 8, 0] }}
                      transition={{ duration: 6 + i, repeat: Infinity, ease: 'easeInOut' }}>
                      
                      <Link to={`/product/${p.slug}`} className="block">
                        <GlassCard hover className="overflow-hidden p-2">
                          <img src={p.images[0]} alt={p.name} loading="lazy" className="aspect-square w-full rounded-2xl object-cover" />
                          <div className="flex items-center justify-between px-1 pb-1 pt-2.5">
                            <span className="text-[12px] font-semibold text-ink">{formatKES(p.price)}</span>
                            {off && <Badge tone="rose">−{off}%</Badge>}
                          </div>
                        </GlassCard>
                      </Link>
                    </motion.div>);

                })}
              </div>
            </div>
          </GlassCard>
        </Reveal>
      </section>

      {/* New arrivals rail */}
      <section className="mx-auto w-full max-w-7xl px-4 pb-20 sm:px-6">
        <Reveal>
          <SectionHeading
            eyebrow="Just landed"
            title="New this week"
            action={
            <MagneticButton to="/new-arrivals" variant="glass" size="sm">
                See all <ArrowRightIcon className="h-3.5 w-3.5" />
              </MagneticButton>
            } />
          
        </Reveal>
        <div className="no-scrollbar -mx-4 mt-8 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-2 sm:mx-0 sm:px-0">
          {newArrivals.map((p) =>
          <div key={p.id} className="w-[70vw] shrink-0 snap-start sm:w-[300px]">
              <ProductCard product={p} compact />
            </div>
          )}
        </div>
      </section>

      {/* Testimonials */}
      <section className="mx-auto w-full max-w-7xl px-4 pb-20 sm:px-6">
        <Reveal>
          <SectionHeading eyebrow="Customers" title="Rated 4.9 by 12,400 shoppers" align="center" />
        </Reveal>
        <Stagger className="mt-10 grid gap-4 md:grid-cols-3">
          {testimonials.map((t) =>
          <StaggerItem key={t.name}>
              <GlassCard hover className="h-full p-6">
                <QuoteIcon className="h-6 w-6 text-electric/40" />
                <p className="mt-4 text-[15px] leading-relaxed text-ink">{t.quote}</p>
                <div className="mt-6 flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-ink text-[13px] font-semibold text-white">
                    {t.name.
                  split(' ').
                  map((n) => n[0]).
                  join('')}
                  </span>
                  <div>
                    <p className="text-sm font-semibold text-ink">{t.name}</p>
                    <p className="text-[11px] text-ink-faint">{t.role}</p>
                  </div>
                </div>
              </GlassCard>
            </StaggerItem>
          )}
        </Stagger>
      </section>

      {/* Closing CTA */}
      <section className="mx-auto w-full max-w-7xl px-4 pb-4 sm:px-6">
        <Reveal kind="blur">
          <GlassCard tone="dark" className="relative overflow-hidden px-8 py-14 text-center sm:px-12">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(10,132,255,0.5),transparent_55%),radial-gradient(circle_at_75%_75%,rgba(124,92,255,0.45),transparent_55%)]" />
            <div className="relative">
              <SparklesIcon className="mx-auto h-6 w-6 text-white/70" />
              <h2 className="mx-auto mt-5 max-w-2xl font-display text-3xl font-semibold tracking-[-0.03em] text-white sm:text-[2.6rem] text-balance">
                Join Aurea Circle for early drops and member pricing
              </h2>
              <p className="mx-auto mt-4 max-w-xl text-[15px] leading-relaxed text-white/70">
                Free membership. Early access to flash sales, KSh 500 referral credit, and priority same-day delivery in Nairobi.
              </p>
              <div className="mt-8 flex flex-wrap justify-center gap-3">
                <MagneticButton to="/account" variant="glass" size="lg">
                  Create your account
                </MagneticButton>
                <MagneticButton to="/deals" variant="dark" size="lg">
                  See member deals
                </MagneticButton>
              </div>
            </div>
          </GlassCard>
        </Reveal>
      </section>
    </div>);

}