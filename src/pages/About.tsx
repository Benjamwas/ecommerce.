import React from 'react';
import { LeafIcon, PackageCheckIcon, SmartphoneIcon, UsersIcon } from 'lucide-react';
import { GlassCard, SectionHeading } from '../components/ui/Glass';
import { Reveal, Stagger, StaggerItem } from '../components/ui/Reveal';
import { Accordion, Breadcrumbs } from '../components/ui/Primitives';
import { MagneticButton } from '../components/ui/Button';
import { productImages } from '../data/products';

const values = [
{ icon: <PackageCheckIcon className="h-5 w-5 text-electric" />, title: 'Fewer, better things', body: 'We cap every category. If a product does not survive a season of daily testing, it does not get listed.' },
{ icon: <SmartphoneIcon className="h-5 w-5 text-emerald2" />, title: 'Built for M-Pesa', body: 'Checkout is designed around how Kenya actually pays. Two taps, one STK push, instant confirmation.' },
{ icon: <LeafIcon className="h-5 w-5 text-grape" />, title: 'Plastic-free packing', body: 'Moulded pulp and paper tape only. Returns ship back in the same box you received.' },
{ icon: <UsersIcon className="h-5 w-5 text-aqua" />, title: 'Humans on support', body: 'Real people, 7am to 10pm, on WhatsApp and in-app. Average first reply under 4 minutes.' }];


const faqs = [
{ q: 'How fast is delivery?', a: 'Same-day within Nairobi for orders placed before 1pm, next-day to Mombasa, Kisumu, Nakuru and Eldoret, and 2–3 days elsewhere in Kenya.' },
{ q: 'Can I pay with M-Pesa?', a: 'Yes — M-Pesa is our primary payment method. We send an STK push to your phone, you enter your PIN, and the order confirms instantly. Paybill and Till fallbacks are also available.' },
{ q: 'What is your returns policy?', a: '30 days on everything, unused and in its original packaging. Start a return from your account and we collect it from your door at no cost.' },
{ q: 'Do you offer warranties?', a: 'All electronics carry a 12-month local warranty serviced in Nairobi. Apparel and accessories carry a 6-month manufacturing warranty.' }];


export function About() {
  return (
    <div className="mx-auto w-full max-w-7xl px-4 py-6 sm:px-6">
      <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'About' }]} />

      <Reveal className="mt-6">
        <GlassCard className="relative overflow-hidden p-8 sm:p-12">
          <div className="grid gap-10 lg:grid-cols-[1.2fr_1fr] lg:items-center">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-ink-faint">Since 2021 · Nairobi</p>
              <h1 className="mt-4 font-display text-4xl font-semibold leading-[1.05] tracking-[-0.04em] text-ink sm:text-[3.2rem] text-balance">
                We started because good things were too hard to buy here.
              </h1>
              <p className="mt-5 max-w-xl text-[16px] leading-relaxed text-ink-muted">
                Aurea began as a single shelf of audio gear in Kilimani. Five years on we ship 2,500 orders a week from three
                warehouses, and we still test every product ourselves before it goes live.
              </p>
              <div className="mt-8 grid max-w-md grid-cols-3 gap-4">
                {[
                { k: '148K', v: 'Orders delivered' },
                { k: '4.9', v: 'Average rating' },
                { k: '3', v: 'Warehouses' }].
                map((s) =>
                <div key={s.v}>
                    <p className="font-display text-2xl font-semibold tracking-[-0.03em] text-ink">{s.k}</p>
                    <p className="mt-0.5 text-[11px] leading-snug text-ink-faint">{s.v}</p>
                  </div>
                )}
              </div>
            </div>
            <div className="relative">
              <div className="absolute inset-8 rounded-[40px] bg-gradient-to-br from-electric/35 to-grape/35 blur-3xl" />
              <img src={productImages.phone} alt="" className="relative w-full rounded-[32px] object-cover" />
            </div>
          </div>
        </GlassCard>
      </Reveal>

      <section className="mt-16">
        <Reveal>
          <SectionHeading eyebrow="How we work" title="Four commitments we do not bend on" />
        </Reveal>
        <Stagger className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {values.map((v) =>
          <StaggerItem key={v.title}>
              <GlassCard hover className="h-full p-6">
                <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-white shadow-soft">{v.icon}</span>
                <h3 className="mt-4 font-display text-[15px] font-semibold text-ink">{v.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-muted">{v.body}</p>
              </GlassCard>
            </StaggerItem>
          )}
        </Stagger>
      </section>

      <section className="mt-16 grid gap-8 lg:grid-cols-[1fr_1.2fr]">
        <Reveal>
          <SectionHeading eyebrow="FAQs" title="Answers to the usual questions" />
          <div className="mt-6">
            <MagneticButton to="/contact" variant="glass" size="sm">
              Still stuck? Talk to us
            </MagneticButton>
          </div>
        </Reveal>
        <Reveal delay={0.1}>
          <GlassCard className="px-6 py-2">
            <Accordion items={faqs} />
          </GlassCard>
        </Reveal>
      </section>
    </div>);

}