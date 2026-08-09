import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRightIcon } from 'lucide-react';
import { GlassCard, SectionHeading } from '../components/ui/Glass';
import { Reveal, Stagger, StaggerItem } from '../components/ui/Reveal';
import { Breadcrumbs } from '../components/ui/Primitives';
import { categories } from '../data/categories';

export function CategoriesPage() {
  return (
    <div className="mx-auto w-full max-w-7xl px-4 py-6 sm:px-6">
      <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Categories' }]} />
      <div className="mt-6">
        <Reveal>
          <SectionHeading
            eyebrow="Categories"
            title="Eight edits, one standard"
            subtitle="Every category is capped — we only stock what survives a full season of daily use." />
          
        </Reveal>
      </div>

      <Stagger className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {categories.map((c, i) =>
        <StaggerItem key={c.id} className={i === 0 ? 'lg:col-span-2' : undefined}>
            <Link to={`/shop?category=${c.slug}`} data-cursor="grow" className="block h-full">
              <GlassCard hover className="group relative h-full overflow-hidden p-0">
                <div className={`relative ${i === 0 ? 'aspect-[16/9]' : 'aspect-[4/3]'} overflow-hidden`}>
                  <img
                  src={c.image}
                  alt={c.name}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105" />
                
                  <div className={`absolute inset-0 bg-gradient-to-tr ${c.accent} opacity-30 transition-opacity duration-500 group-hover:opacity-50`} />
                  <div className="absolute inset-x-4 bottom-4 flex items-end justify-between">
                    <div className="rounded-2xl bg-white/75 px-4 py-3 backdrop-blur">
                      <h2 className="font-display text-lg font-semibold tracking-[-0.02em] text-ink">{c.name}</h2>
                      <p className="text-xs text-ink-muted">
                        {c.blurb} · {c.count} items
                      </p>
                    </div>
                    <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-white/80 text-ink backdrop-blur transition-transform duration-300 group-hover:-translate-y-1">
                      <ArrowUpRightIcon className="h-4 w-4" />
                    </span>
                  </div>
                </div>
              </GlassCard>
            </Link>
          </StaggerItem>
        )}
      </Stagger>
    </div>);

}