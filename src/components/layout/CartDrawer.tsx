import { useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { MinusIcon, PlusIcon, ShoppingBagIcon, TagIcon, Trash2Icon } from 'lucide-react';
import { useStore } from '../../contexts/StoreContext';
import { getProductById } from '../../data/products';
import { formatKES } from '../../utils/format';
import { Drawer } from '../ui/Overlay';
import { MagneticButton } from '../ui/Button';
import { Badge } from '../ui/Primitives';
import { EmptyState } from '../ui/Feedback';

export function CartDrawer() {
  const { cart, cartOpen, setCartOpen, updateQty, removeFromCart, totals, coupon, applyCoupon, removeCoupon } = useStore();
  const [code, setCode] = useState('');

  return (
    <Drawer
      open={cartOpen}
      onClose={() => setCartOpen(false)}
      title={`Your bag${cart.length ? ` · ${cart.length} item${cart.length > 1 ? 's' : ''}` : ''}`}
      footer={
      cart.length > 0 ?
      <div className="space-y-3">
            <Row label="Subtotal" value={formatKES(totals.subtotal)} />
            {totals.couponValue > 0 && <Row label={`Coupon ${coupon}`} value={`− ${formatKES(totals.couponValue)}`} tone="emerald" />}
            <Row label="Shipping" value={totals.shipping === 0 ? 'Free' : formatKES(totals.shipping)} />
            <Row label="VAT (16%)" value={formatKES(totals.tax)} />
            <div className="flex items-baseline justify-between border-t border-white/60 pt-3">
              <span className="text-sm font-semibold text-ink">Total</span>
              <span className="font-display text-xl font-semibold text-ink">{formatKES(totals.total)}</span>
            </div>
            <MagneticButton to="/checkout" size="lg" className="w-full" onClick={() => setCartOpen(false)}>
              Checkout securely
            </MagneticButton>
            <p className="text-center text-[11px] text-ink-faint">M-Pesa, card, bank transfer or cash on delivery</p>
          </div> :
      undefined
      }>
      
      {cart.length === 0 ?
      <EmptyState
        icon={<ShoppingBagIcon className="h-6 w-6" />}
        title="Your bag is empty"
        description="Browse the collection and add something you will actually keep."
        action={
        <MagneticButton to="/shop" size="sm" onClick={() => setCartOpen(false)}>
              Start shopping
            </MagneticButton>
        } /> :


      <div className="space-y-3">
          <AnimatePresence initial={false}>
            {cart.map((line) => {
            const p = getProductById(line.productId);
            if (!p) return null;
            return (
              <motion.article
                key={line.productId}
                layout
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, x: 60, height: 0, marginBottom: 0 }}
                transition={{ type: 'spring', stiffness: 320, damping: 30 }}
                className="flex gap-3 rounded-3xl border border-white/70 bg-white/60 p-3">
                
                  <img src={p.images[0]} alt={p.name} className="h-20 w-20 rounded-2xl object-cover" />
                  <div className="min-w-0 flex-1">
                    <div className="flex items-start justify-between gap-2">
                      <Link to={`/product/${p.slug}`} onClick={() => setCartOpen(false)} className="truncate text-sm font-semibold text-ink">
                        {p.name}
                      </Link>
                      <button
                      onClick={() => removeFromCart(p.id)}
                      aria-label={`Remove ${p.name}`}
                      className="rounded-lg p-1 text-ink-faint transition hover:bg-rose-50 hover:text-rose-500">
                      
                        <Trash2Icon className="h-3.5 w-3.5" />
                      </button>
                    </div>
                    <p className="mt-0.5 text-[11px] text-ink-faint">
                      {p.colors.find((c) => c.value === line.color)?.label ?? p.colors[0]?.label} · {line.size}
                    </p>
                    <div className="mt-2.5 flex items-center justify-between">
                      <div className="flex items-center gap-1 rounded-xl border border-white/70 bg-white/80 p-0.5">
                        <button
                        onClick={() => updateQty(p.id, line.qty - 1)}
                        aria-label="Decrease quantity"
                        className="flex h-7 w-7 items-center justify-center rounded-lg text-ink-muted transition hover:bg-black/5">
                        
                          <MinusIcon className="h-3 w-3" />
                        </button>
                        <span className="w-6 text-center text-[13px] font-semibold text-ink">{line.qty}</span>
                        <button
                        onClick={() => updateQty(p.id, line.qty + 1)}
                        aria-label="Increase quantity"
                        className="flex h-7 w-7 items-center justify-center rounded-lg text-ink-muted transition hover:bg-black/5">
                        
                          <PlusIcon className="h-3 w-3" />
                        </button>
                      </div>
                      <span className="text-sm font-semibold text-ink">{formatKES(p.price * line.qty)}</span>
                    </div>
                  </div>
                </motion.article>);

          })}
          </AnimatePresence>

          <div className="rounded-3xl border border-white/70 bg-white/60 p-3">
            <p className="mb-2 flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.12em] text-ink-faint">
              <TagIcon className="h-3.5 w-3.5" /> Coupon
            </p>
            {coupon ?
          <div className="flex items-center justify-between">
                <Badge tone="emerald">{coupon} applied</Badge>
                <button onClick={removeCoupon} className="text-xs font-semibold text-ink-muted hover:text-rose-500">
                  Remove
                </button>
              </div> :

          <form
            className="flex gap-2"
            onSubmit={(e) => {
              e.preventDefault();
              applyCoupon(code).then((ok) => { if (ok) setCode(''); });
            }}>
            
                <label htmlFor="cart-coupon" className="sr-only">
                  Coupon code
                </label>
                <input
              id="cart-coupon"
              value={code}
              onChange={(e) => setCode(e.target.value)}
              placeholder="Try MPESA10"
              className="h-10 flex-1 rounded-xl border border-white/70 bg-white/80 px-3 text-sm uppercase text-ink outline-none focus:border-electric/60" />
            
                <MagneticButton type="submit" variant="glass" size="sm">
                  Apply
                </MagneticButton>
              </form>
          }
          </div>

          {totals.savings > 0 &&
        <p className="text-center text-xs font-semibold text-emerald2">You are saving {formatKES(totals.savings)} today</p>
        }
        </div>
      }
    </Drawer>);

}

function Row({ label, value, tone }: {label: string;value: string;tone?: 'emerald';}) {
  return (
    <div className="flex items-center justify-between text-sm">
      <span className="text-ink-muted">{label}</span>
      <span className={tone === 'emerald' ? 'font-semibold text-emerald2' : 'font-medium text-ink'}>{value}</span>
    </div>);

}