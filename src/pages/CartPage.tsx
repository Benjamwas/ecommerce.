import { useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { MinusIcon, PlusIcon, ShoppingBagIcon, TagIcon, Trash2Icon } from 'lucide-react';
import { useStore } from '../contexts/StoreContext';
import { getProductById } from '../data/products';
import { formatKES } from '../utils/format';
import { GlassCard, SectionHeading } from '../components/ui/Glass';
import { MagneticButton } from '../components/ui/Button';
import { Badge, Breadcrumbs } from '../components/ui/Primitives';
import { EmptyState } from '../components/ui/Feedback';
import { OrderSummary } from '../components/checkout/OrderSummary';

export function CartPage() {
  const { cart, updateQty, removeFromCart, coupon, applyCoupon, removeCoupon } = useStore();
  const [code, setCode] = useState('');

  return (
    <div className="mx-auto w-full max-w-7xl px-4 py-6 sm:px-6">
      <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Your bag' }]} />
      <div className="mt-6">
        <SectionHeading eyebrow="Bag" title="Your bag" subtitle={`${cart.length} product${cart.length === 1 ? '' : 's'} ready to go`} />
      </div>

      {cart.length === 0 ?
      <div className="mt-10">
          <EmptyState
          icon={<ShoppingBagIcon className="h-6 w-6" />}
          title="Nothing here yet"
          description="Add something from the collection and it will show up here."
          action={
          <MagneticButton to="/shop" size="sm">
                Browse the shop
              </MagneticButton>
          } />
        
        </div> :

      <div className="mt-10 grid gap-4 lg:grid-cols-[1.6fr_1fr] lg:items-start">
          <div className="space-y-3">
            <AnimatePresence initial={false}>
              {cart.map((line) => {
              const p = getProductById(line.productId);
              if (!p) return null;
              return (
                <motion.article
                  key={line.productId}
                  layout
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, x: 60, height: 0 }}
                  transition={{ type: 'spring', stiffness: 300, damping: 30 }}>
                  
                    <GlassCard className="flex gap-4 p-4">
                      <Link to={`/product/${p.slug}`} className="shrink-0">
                        <img src={p.images[0]} alt={p.name} className="h-24 w-24 rounded-2xl object-cover sm:h-28 sm:w-28" />
                      </Link>
                      <div className="flex min-w-0 flex-1 flex-col">
                        <div className="flex items-start justify-between gap-3">
                          <div className="min-w-0">
                            <Link to={`/product/${p.slug}`} className="font-display text-[15px] font-semibold text-ink hover:text-electric">
                              {p.name}
                            </Link>
                            <p className="mt-0.5 text-xs text-ink-faint">
                              {p.colors.find((c) => c.value === line.color)?.label ?? p.colors[0]?.label} · {line.size} · {p.brand}
                            </p>
                            {p.stock <= 10 && p.stock > 0 &&
                          <span className="mt-2 inline-block">
                                <Badge tone="amber">Only {p.stock} left</Badge>
                              </span>
                          }
                          </div>
                          <button
                          onClick={() => removeFromCart(p.id)}
                          aria-label={`Remove ${p.name}`}
                          className="rounded-xl p-2 text-ink-faint transition hover:bg-rose-50 hover:text-rose-500">
                          
                            <Trash2Icon className="h-4 w-4" />
                          </button>
                        </div>
                        <div className="mt-auto flex flex-wrap items-center justify-between gap-3 pt-4">
                          <div className="flex items-center gap-1 rounded-2xl border border-white/70 bg-white/80 p-1">
                            <button
                            onClick={() => updateQty(p.id, line.qty - 1)}
                            aria-label="Decrease quantity"
                            className="flex h-8 w-8 items-center justify-center rounded-xl text-ink-muted transition hover:bg-black/5">
                            
                              <MinusIcon className="h-3.5 w-3.5" />
                            </button>
                            <span className="w-7 text-center text-sm font-semibold text-ink">{line.qty}</span>
                            <button
                            onClick={() => updateQty(p.id, line.qty + 1)}
                            aria-label="Increase quantity"
                            className="flex h-8 w-8 items-center justify-center rounded-xl text-ink-muted transition hover:bg-black/5">
                            
                              <PlusIcon className="h-3.5 w-3.5" />
                            </button>
                          </div>
                          <div className="text-right">
                            <p className="font-display text-[17px] font-semibold text-ink">{formatKES(p.price * line.qty)}</p>
                            {p.oldPrice &&
                          <p className="text-[11px] text-ink-faint line-through">{formatKES(p.oldPrice * line.qty)}</p>
                          }
                          </div>
                        </div>
                      </div>
                    </GlassCard>
                  </motion.article>);

            })}
            </AnimatePresence>

            <GlassCard className="p-5">
              <p className="mb-3 flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.12em] text-ink-faint">
                <TagIcon className="h-3.5 w-3.5" /> Have a coupon?
              </p>
              {coupon ?
            <div className="flex items-center justify-between">
                  <Badge tone="emerald">{coupon} applied</Badge>
                  <button onClick={removeCoupon} className="text-xs font-semibold text-ink-muted hover:text-rose-500">
                    Remove
                  </button>
                </div> :

            <form
              className="flex flex-wrap gap-2"
              onSubmit={(e) => {
                e.preventDefault();
                applyCoupon(code).then((ok) => { if (ok) setCode(''); });
              }}>
              
                  <label htmlFor="page-coupon" className="sr-only">
                    Coupon code
                  </label>
                  <input
                id="page-coupon"
                value={code}
                onChange={(e) => setCode(e.target.value)}
                placeholder="MPESA10, WELCOME2K…"
                className="h-11 flex-1 rounded-2xl border border-white/70 bg-white/80 px-4 text-sm uppercase text-ink outline-none focus:border-electric/60" />
              
                  <MagneticButton type="submit" variant="glass">
                    Apply coupon
                  </MagneticButton>
                </form>
            }
            </GlassCard>
          </div>

          <div className="lg:sticky lg:top-28">
            <OrderSummary showCheckoutButton />
          </div>
        </div>
      }
    </div>);

}