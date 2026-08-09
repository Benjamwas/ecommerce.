import React, { useEffect, useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  CheckIcon,
  HeartIcon,
  MinusIcon,
  PlayCircleIcon,
  PlusIcon,
  RotateCcwIcon,
  Share2Icon,
  ShieldCheckIcon,
  ShoppingBagIcon,
  TruckIcon } from
'lucide-react';
import { getProduct, products } from '../data/products';
import { reviews } from '../data/commerce';
import { useStore } from '../contexts/StoreContext';
import { cn, discountPercent, formatKES } from '../utils/format';
import { GlassCard, SectionHeading } from '../components/ui/Glass';
import { MagneticButton } from '../components/ui/Button';
import { Badge, Breadcrumbs, ProgressBar, Rating, Tabs } from '../components/ui/Primitives';
import { Reveal, Stagger, StaggerItem } from '../components/ui/Reveal';
import { ProductCard } from '../components/shop/ProductCard';
import { NotFound } from './NotFound';
import { PageLoader } from '../components/ui/Feedback';

export function ProductDetails() {
  const { slug } = useParams();
  const product = slug ? getProduct(slug) : undefined;
  const { addToCart, toggleWishlist, wishlist, setCartOpen, toast } = useStore();
  const [loading, setLoading] = useState(true);
  const [active, setActive] = useState(0);
  const [color, setColor] = useState(product?.colors[0]?.value);
  const [size, setSize] = useState(product?.sizes[0]);
  const [qty, setQty] = useState(1);
  const [tab, setTab] = useState('details');

  useEffect(() => {
    setLoading(true);
    setActive(0);
    setQty(1);
    setColor(product?.colors[0]?.value);
    setSize(product?.sizes[0]);
    const t = window.setTimeout(() => setLoading(false), 420);
    return () => window.clearTimeout(t);
  }, [slug, product]);

  const related = useMemo(
    () => products.filter((p) => p.id !== product?.id && p.category === product?.category).slice(0, 4),
    [product]
  );
  const productReviews = useMemo(() => reviews.filter((r) => r.product === product?.name && r.status === 'approved'), [product]);

  if (!product) return <NotFound />;
  if (loading) return <PageLoader label="Loading product" />;

  const off = discountPercent(product.price, product.oldPrice);
  const saved = wishlist.includes(product.id);
  const gallery = [...product.images, ...(product.hasVideo ? ['video'] : []), '360'];

  return (
    <div className="mx-auto w-full max-w-7xl px-4 py-6 sm:px-6">
      <Breadcrumbs
        items={[
        { label: 'Home', to: '/' },
        { label: 'Shop', to: '/shop' },
        { label: product.category, to: `/shop?category=${product.category.toLowerCase()}` },
        { label: product.name }]
        } />
      

      <div className="mt-6 grid gap-8 lg:grid-cols-[1.05fr_1fr]">
        {/* Gallery */}
        <Reveal kind="scale">
          <div className="lg:sticky lg:top-28">
            <GlassCard className="overflow-hidden p-3">
              <div className="relative aspect-square overflow-hidden rounded-[22px] bg-white/70">
                {gallery[active] === 'video' ?
                <div className="flex h-full w-full flex-col items-center justify-center gap-3 bg-ink text-white">
                    <PlayCircleIcon className="h-14 w-14 text-white/80" />
                    <p className="text-sm font-medium">Product film · 0:48</p>
                    <p className="text-xs text-white/60">Tap to play the hands-on walkthrough</p>
                  </div> :
                gallery[active] === '360' ?
                <div className="flex h-full w-full flex-col items-center justify-center gap-3 bg-white/80">
                    <motion.div animate={{ rotate: 360 }} transition={{ duration: 8, repeat: Infinity, ease: 'linear' }}>
                      <RotateCcwIcon className="h-12 w-12 text-electric" />
                    </motion.div>
                    <p className="text-sm font-semibold text-ink">360° preview</p>
                    <p className="max-w-[16rem] text-center text-xs text-ink-muted">Drag to spin the product once the viewer loads.</p>
                  </div> :

                <motion.img
                  key={active}
                  initial={{ opacity: 0, scale: 1.04 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                  src={gallery[active]}
                  alt={product.name}
                  className="h-full w-full object-cover" />

                }
                {off &&
                <span className="absolute left-4 top-4">
                    <Badge tone="rose">−{off}% today</Badge>
                  </span>
                }
              </div>
              <div className="mt-3 flex gap-2 overflow-x-auto pb-1">
                {gallery.map((item, i) =>
                <button
                  key={`${item}-${i}`}
                  onClick={() => setActive(i)}
                  aria-label={`View media ${i + 1}`}
                  className={cn(
                    'flex h-16 w-16 shrink-0 items-center justify-center overflow-hidden rounded-xl border-2 bg-white/70 transition',
                    i === active ? 'border-electric' : 'border-white/70 opacity-75 hover:opacity-100'
                  )}>
                  
                    {item === 'video' ?
                  <PlayCircleIcon className="h-5 w-5 text-ink-muted" /> :
                  item === '360' ?
                  <RotateCcwIcon className="h-5 w-5 text-ink-muted" /> :

                  <img src={item} alt="" className="h-full w-full object-cover" />
                  }
                  </button>
                )}
              </div>
            </GlassCard>
          </div>
        </Reveal>

        {/* Info */}
        <Reveal delay={0.08}>
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-ink-faint">
              {product.brand} · {product.sku}
            </p>
            <h1 className="mt-3 font-display text-3xl font-semibold leading-tight tracking-[-0.035em] text-ink sm:text-[2.6rem]">
              {product.name}
            </h1>
            <p className="mt-2 text-[15px] text-ink-muted">{product.tagline}</p>

            <div className="mt-4 flex flex-wrap items-center gap-4">
              <Rating value={product.rating} count={product.reviewCount} size="md" />
              <span className="text-xs text-ink-faint">{product.sold.toLocaleString()} sold</span>
            </div>

            <div className="mt-6 flex flex-wrap items-baseline gap-3">
              <span className="font-display text-3xl font-semibold tracking-[-0.03em] text-ink">{formatKES(product.price)}</span>
              {product.oldPrice && <span className="text-sm text-ink-faint line-through">{formatKES(product.oldPrice)}</span>}
              {off && <Badge tone="emerald">You save {formatKES((product.oldPrice ?? 0) - product.price)}</Badge>}
            </div>
            <p className="mt-1.5 text-xs text-ink-faint">Inclusive of 16% VAT · or 4 interest-free instalments</p>

            <div className="mt-7 space-y-5">
              <div>
                <p className="mb-2.5 text-[11px] font-semibold uppercase tracking-[0.12em] text-ink-faint">
                  Colour · {product.colors.find((c) => c.value === color)?.label}
                </p>
                <div className="flex gap-2.5">
                  {product.colors.map((c) =>
                  <button
                    key={c.value}
                    onClick={() => setColor(c.value)}
                    aria-label={c.label}
                    aria-pressed={color === c.value}
                    data-cursor="grow"
                    className={cn(
                      'relative h-10 w-10 rounded-full border-2 transition-transform duration-200 hover:scale-110',
                      color === c.value ? 'border-ink' : 'border-white/80 shadow-soft'
                    )}
                    style={{ background: c.swatch }}>
                    
                      {color === c.value && <CheckIcon className="absolute inset-0 m-auto h-4 w-4 text-white mix-blend-difference" />}
                    </button>
                  )}
                </div>
              </div>

              <div>
                <p className="mb-2.5 text-[11px] font-semibold uppercase tracking-[0.12em] text-ink-faint">
                  {product.sizes[0]?.includes('GB') ? 'Storage' : 'Size'}
                </p>
                <div className="flex flex-wrap gap-2">
                  {product.sizes.map((s) =>
                  <button
                    key={s}
                    onClick={() => setSize(s)}
                    aria-pressed={size === s}
                    data-cursor="grow"
                    className={cn(
                      'min-w-[62px] rounded-2xl px-4 py-2.5 text-[13px] font-medium transition',
                      size === s ? 'bg-ink text-white shadow-lift' : 'border border-white/70 bg-white/60 text-ink-muted hover:bg-white hover:text-ink'
                    )}>
                    
                      {s}
                    </button>
                  )}
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-4">
                <div className="flex items-center gap-1 rounded-2xl border border-white/70 bg-white/70 p-1">
                  <button
                    onClick={() => setQty((q) => Math.max(1, q - 1))}
                    aria-label="Decrease quantity"
                    className="flex h-9 w-9 items-center justify-center rounded-xl text-ink-muted transition hover:bg-black/5">
                    
                    <MinusIcon className="h-3.5 w-3.5" />
                  </button>
                  <span className="w-8 text-center text-sm font-semibold text-ink">{qty}</span>
                  <button
                    onClick={() => setQty((q) => Math.min(product.stock || 1, q + 1))}
                    aria-label="Increase quantity"
                    className="flex h-9 w-9 items-center justify-center rounded-xl text-ink-muted transition hover:bg-black/5">
                    
                    <PlusIcon className="h-3.5 w-3.5" />
                  </button>
                </div>
                {product.stock > 0 ?
                <p className="text-xs font-semibold text-emerald2">
                    In stock · {product.stock} available{product.stock <= 10 && ' — low'}
                  </p> :

                <p className="text-xs font-semibold text-rose-500">Out of stock · {product.incoming} arriving soon</p>
                }
              </div>
            </div>

            <div className="mt-7 flex flex-wrap gap-2.5">
              <MagneticButton
                size="lg"
                disabled={product.stock === 0}
                onClick={() => {
                  addToCart(product.id, { qty, color, size, silent: true });
                  setCartOpen(true);
                }}>
                
                Buy now
              </MagneticButton>
              <MagneticButton
                variant="glass"
                size="lg"
                disabled={product.stock === 0}
                onClick={() => addToCart(product.id, { qty, color, size })}>
                
                <ShoppingBagIcon className="h-4 w-4" /> Add to bag
              </MagneticButton>
              <MagneticButton variant="glass" size="lg" aria-label="Add to wishlist" onClick={() => toggleWishlist(product.id)}>
                <HeartIcon className={cn('h-4 w-4', saved && 'fill-rose-500 text-rose-500')} />
              </MagneticButton>
              <MagneticButton
                variant="glass"
                size="lg"
                aria-label="Share product"
                onClick={() => toast({ title: 'Link copied', description: 'Share it anywhere', variant: 'success' })}>
                
                <Share2Icon className="h-4 w-4" />
              </MagneticButton>
            </div>

            <div className="mt-7 grid gap-3 sm:grid-cols-3">
              {[
              { icon: <TruckIcon className="h-4 w-4 text-electric" />, title: 'Free delivery', body: 'Nairobi same-day, 24h nationwide' },
              { icon: <RotateCcwIcon className="h-4 w-4 text-grape" />, title: '30-day returns', body: 'Collected from your door' },
              { icon: <ShieldCheckIcon className="h-4 w-4 text-emerald2" />, title: '12-month warranty', body: 'Serviced locally in Nairobi' }].
              map((s) =>
              <div key={s.title} className="rounded-2xl border border-white/70 bg-white/55 p-3.5 backdrop-blur">
                  {s.icon}
                  <p className="mt-2 text-[13px] font-semibold text-ink">{s.title}</p>
                  <p className="mt-0.5 text-[11px] leading-snug text-ink-faint">{s.body}</p>
                </div>
              )}
            </div>
          </div>
        </Reveal>
      </div>

      {/* Detail tabs */}
      <section className="mt-16">
        <Tabs
          tabs={[
          { id: 'details', label: 'Details' },
          { id: 'specs', label: 'Specifications' },
          { id: 'shipping', label: 'Shipping & returns' },
          { id: 'reviews', label: `Reviews (${product.reviewCount.toLocaleString()})` }]
          }
          active={tab}
          onChange={setTab}
          className="w-full max-w-2xl" />
        

        <GlassCard className="mt-6 p-6 sm:p-8">
          {tab === 'details' &&
          <div className="max-w-3xl">
              <p className="text-[15px] leading-relaxed text-ink-muted">{product.description}</p>
              <ul className="mt-6 grid gap-2.5 sm:grid-cols-2">
                {['Tested for a full season before listing', 'Ships in plastic-free packaging', 'Local warranty, no shipping abroad', 'Free lifetime setup support'].map(
                (line) =>
                <li key={line} className="flex items-start gap-2 text-sm text-ink-muted">
                      <CheckIcon className="mt-0.5 h-4 w-4 shrink-0 text-emerald2" />
                      {line}
                    </li>

              )}
              </ul>
            </div>
          }

          {tab === 'specs' &&
          <dl className="grid gap-x-10 gap-y-3 sm:grid-cols-2">
              {[
            ['Brand', product.brand],
            ['SKU', product.sku],
            ['Category', product.category],
            ['Weight', product.weight],
            ['Variants', `${product.colors.length} colours · ${product.sizes.length} options`],
            ['Tags', product.tags.join(', ')]].
            map(([k, v]) =>
            <div key={k} className="flex justify-between gap-6 border-b border-black/5 py-2.5">
                  <dt className="text-sm text-ink-faint">{k}</dt>
                  <dd className="text-sm font-medium text-ink">{v}</dd>
                </div>
            )}
            </dl>
          }

          {tab === 'shipping' &&
          <div className="grid gap-6 sm:grid-cols-3">
              {[
            { title: 'Standard · KSh 350', body: 'Nairobi same-day for orders before 1pm. 24 hours to major towns, 2–3 days elsewhere.' },
            { title: 'Express · KSh 900', body: 'Guaranteed within 4 hours inside Nairobi, tracked door to door with a named rider.' },
            { title: 'Pickup · Free', body: 'Collect from Riverside Drive 14 between 9am and 6pm, or from any Aurea partner point.' }].
            map((s) =>
            <div key={s.title}>
                  <p className="font-display text-[15px] font-semibold text-ink">{s.title}</p>
                  <p className="mt-2 text-sm leading-relaxed text-ink-muted">{s.body}</p>
                </div>
            )}
            </div>
          }

          {tab === 'reviews' &&
          <div className="grid gap-8 lg:grid-cols-[240px_1fr]">
              <div>
                <p className="font-display text-5xl font-semibold tracking-[-0.04em] text-ink">{product.rating.toFixed(1)}</p>
                <div className="mt-2">
                  <Rating value={product.rating} count={product.reviewCount} />
                </div>
                <div className="mt-5 space-y-2">
                  {[5, 4, 3, 2, 1].map((star, i) =>
                <div key={star} className="flex items-center gap-2">
                      <span className="w-3 text-[11px] text-ink-faint">{star}</span>
                      <ProgressBar value={[78, 15, 4, 2, 1][i]} tone="amber" />
                      <span className="w-8 text-right text-[11px] text-ink-faint">{[78, 15, 4, 2, 1][i]}%</span>
                    </div>
                )}
                </div>
              </div>
              <div className="space-y-4">
                {productReviews.length === 0 && <p className="text-sm text-ink-muted">No written reviews yet for this product.</p>}
                {productReviews.map((r) =>
              <div key={r.id} className="rounded-3xl border border-white/70 bg-white/55 p-5">
                    <div className="flex items-center justify-between gap-3">
                      <div className="flex items-center gap-3">
                        <span className="flex h-9 w-9 items-center justify-center rounded-2xl bg-ink text-[12px] font-semibold text-white">
                          {r.avatarInitials}
                        </span>
                        <div>
                          <p className="text-sm font-semibold text-ink">{r.author}</p>
                          <p className="text-[11px] text-ink-faint">Verified purchase · {r.date}</p>
                        </div>
                      </div>
                      <Rating value={r.rating} />
                    </div>
                    <p className="mt-3 text-sm font-semibold text-ink">{r.title}</p>
                    <p className="mt-1 text-sm leading-relaxed text-ink-muted">{r.body}</p>
                    {r.reply &&
                <p className="mt-3 rounded-2xl bg-white/70 p-3 text-xs text-ink-muted">
                        <span className="font-semibold text-ink">Aurea replied:</span> {r.reply}
                      </p>
                }
                  </div>
              )}
              </div>
            </div>
          }
        </GlassCard>
      </section>

      {/* Related */}
      {related.length > 0 &&
      <section className="mt-16">
          <Reveal>
            <SectionHeading eyebrow="You may also like" title={`More in ${product.category}`} />
          </Reveal>
          <Stagger className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {related.map((p) =>
          <StaggerItem key={p.id} className="h-full">
                <ProductCard product={p} compact />
              </StaggerItem>
          )}
          </Stagger>
        </section>
      }

      <div className="mt-12 text-center">
        <Link to="/shop" className="text-sm font-semibold text-electric hover:underline">
          ← Back to all products
        </Link>
      </div>
    </div>);

}