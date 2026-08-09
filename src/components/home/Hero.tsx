import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRightIcon, PlayIcon, ShieldCheckIcon, SmartphoneIcon, TruckIcon } from 'lucide-react';
import { MagneticButton } from '../ui/Button';
import { GlassCard } from '../ui/Glass';
import { Badge, Rating } from '../ui/Primitives';
import { formatKES } from '../../utils/format';
import { productImages } from '../../data/products';

export function Hero() {
  const [offset, setOffset] = useState(0);

  useEffect(() => {
    const onScroll = () => setOffset(window.scrollY);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <section className="relative mx-auto w-full max-w-7xl px-4 pt-6 sm:px-6">
      <div className="grid items-center gap-10 lg:grid-cols-[1.05fr_1fr]">
        <div className="relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20, filter: 'blur(10px)' }}
            animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            transition={{ duration: 0.8, delay: 0.05, ease: [0.22, 1, 0.36, 1] }}>
            
            <Badge tone="blue" className="mb-5">
              <span className="h-1.5 w-1.5 rounded-full bg-electric" /> New season · Aurora Pro has landed
            </Badge>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 28, filter: 'blur(14px)' }}
            animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            transition={{ duration: 0.9, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
            className="font-display text-[2.7rem] font-semibold leading-[1.02] tracking-[-0.04em] text-ink sm:text-6xl lg:text-[4.4rem] text-balance">
            
            Beautifully made
            <br />
            things, delivered
            <br />
            <span className="bg-gradient-to-r from-electric via-grape to-aqua bg-clip-text text-transparent">by tomorrow.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.24 }}
            className="mt-6 max-w-md text-[16px] leading-relaxed text-ink-muted">
            
            Technology, apparel and home goods chosen for how they feel in daily use. Pay with M-Pesa in two taps, track every
            step, return within 30 days.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.34 }}
            className="mt-8 flex flex-wrap items-center gap-3">
            
            <MagneticButton to="/shop" size="lg">
              Shop now <ArrowRightIcon className="h-4 w-4" />
            </MagneticButton>
            <MagneticButton to="/new-arrivals" variant="glass" size="lg">
              <PlayIcon className="h-3.5 w-3.5" /> View collection
            </MagneticButton>
          </motion.div>

          <motion.dl
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.5 }}
            className="mt-10 grid max-w-lg grid-cols-3 gap-4">
            
            {[
            { icon: <TruckIcon className="h-4 w-4 text-electric" />, k: '24 hrs', v: 'Nationwide delivery' },
            { icon: <SmartphoneIcon className="h-4 w-4 text-emerald2" />, k: 'M-Pesa', v: 'Pay in two taps' },
            { icon: <ShieldCheckIcon className="h-4 w-4 text-grape" />, k: '30 days', v: 'Easy returns' }].
            map((s) =>
            <div key={s.k} className="rounded-2xl border border-white/70 bg-white/55 px-3.5 py-3 backdrop-blur">
                {s.icon}
                <dt className="mt-2 font-display text-sm font-semibold text-ink">{s.k}</dt>
                <dd className="text-[11px] leading-snug text-ink-faint">{s.v}</dd>
              </div>
            )}
          </motion.dl>
        </div>

        {/* Product showcase with parallax + floating glass cards */}
        <div className="relative">
          <motion.div
            initial={{ opacity: 0, scale: 0.92, filter: 'blur(18px)' }}
            animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
            transition={{ duration: 1.1, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            style={{ transform: `translateY(${offset * -0.05}px)` }}
            className="relative mx-auto max-w-md">
            
            <div className="absolute inset-6 rounded-[42px] bg-gradient-to-br from-electric/40 via-grape/35 to-aqua/40 blur-3xl" />
            <GlassCard className="relative overflow-hidden rounded-[36px] p-3">
              <img
                src={productImages.phone}
                alt="Aurora Pro Titanium smartphone"
                className="w-full rounded-[28px] object-cover" />
              
            </GlassCard>

            <motion.div
              className="absolute -left-4 top-10 sm:-left-10"
              animate={{ y: [0, -12, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}>
              
              <GlassCard className="w-[168px] p-3">
                <div className="flex items-center gap-2.5">
                  <img src={productImages.headphones} alt="" className="h-11 w-11 rounded-xl object-cover" />
                  <div className="min-w-0">
                    <p className="truncate text-[12px] font-semibold text-ink">Halo Studio</p>
                    <p className="text-[11px] text-ink-faint">{formatKES(42500)}</p>
                  </div>
                </div>
                <div className="mt-2.5">
                  <Rating value={4.8} />
                </div>
              </GlassCard>
            </motion.div>

            <motion.div
              className="absolute -right-3 bottom-16 sm:-right-8"
              animate={{ y: [0, 14, 0] }}
              transition={{ duration: 7.5, repeat: Infinity, ease: 'easeInOut', delay: 0.6 }}>
              
              <GlassCard className="w-[184px] p-3.5">
                <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-ink-faint">Order ORD-48120</p>
                <p className="mt-1.5 text-[13px] font-semibold text-ink">Out for delivery</p>
                <div className="mt-2.5 flex gap-1">
                  {[0, 1, 2, 3, 4, 5].map((i) =>
                  <span key={i} className={`h-1.5 flex-1 rounded-full ${i < 5 ? 'bg-emerald2' : 'bg-black/10'}`} />
                  )}
                </div>
                <p className="mt-2 text-[11px] text-ink-faint">Arriving today, by 6:00 PM</p>
              </GlassCard>
            </motion.div>

            <motion.div
              className="absolute -bottom-6 left-6 sm:left-0"
              animate={{ y: [0, -9, 0] }}
              transition={{ duration: 5.4, repeat: Infinity, ease: 'easeInOut', delay: 1.2 }}>
              
              <GlassCard className="flex items-center gap-2 px-3.5 py-2.5">
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-emerald2/15 text-[11px] font-bold text-emerald2">
                  M
                </span>
                <p className="text-[12px] font-semibold text-ink">M-Pesa confirmed</p>
              </GlassCard>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>);

}