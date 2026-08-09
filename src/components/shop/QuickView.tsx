import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { HeartIcon, ShoppingBagIcon, TruckIcon } from 'lucide-react';
import { Product } from '../../types';
import { useStore } from '../../contexts/StoreContext';
import { cn, discountPercent, formatKES } from '../../utils/format';
import { GlassModal } from '../ui/Overlay';
import { MagneticButton } from '../ui/Button';
import { Badge, Rating } from '../ui/Primitives';

export function QuickView({ product, open, onClose }: {product: Product;open: boolean;onClose: () => void;}) {
  const { addToCart, toggleWishlist, wishlist } = useStore();
  const [color, setColor] = useState(product.colors[0]?.value);
  const [size, setSize] = useState(product.sizes[0]);
  const [image, setImage] = useState(0);
  const off = discountPercent(product.price, product.oldPrice);
  const saved = wishlist.includes(product.id);

  return (
    <GlassModal open={open} onClose={onClose} title={product.name} description={product.tagline} size="lg">
      <div className="grid gap-6 sm:grid-cols-2">
        <div>
          <div className="overflow-hidden rounded-3xl bg-white/70">
            <img src={product.images[image]} alt={product.name} className="aspect-square w-full object-cover" />
          </div>
          <div className="mt-3 flex gap-2">
            {product.images.map((img, i) =>
            <button
              key={img}
              onClick={() => setImage(i)}
              aria-label={`View image ${i + 1}`}
              className={cn(
                'h-14 w-14 overflow-hidden rounded-xl border-2 transition',
                i === image ? 'border-electric' : 'border-white/70 opacity-70 hover:opacity-100'
              )}>
              
                <img src={img} alt="" className="h-full w-full object-cover" />
              </button>
            )}
          </div>
        </div>

        <div className="flex flex-col">
          <div className="flex items-center gap-2">
            <Rating value={product.rating} count={product.reviewCount} size="md" />
          </div>
          <div className="mt-3 flex items-baseline gap-3">
            <span className="font-display text-2xl font-semibold text-ink">{formatKES(product.price)}</span>
            {product.oldPrice && <span className="text-sm text-ink-faint line-through">{formatKES(product.oldPrice)}</span>}
            {off && <Badge tone="emerald">Save {off}%</Badge>}
          </div>
          <p className="mt-3 text-sm leading-relaxed text-ink-muted">{product.description}</p>

          <div className="mt-5 space-y-4">
            <div>
              <p className="mb-2 text-[11px] font-semibold uppercase tracking-[0.12em] text-ink-faint">Colour</p>
              <div className="flex gap-2">
                {product.colors.map((c) =>
                <button
                  key={c.value}
                  onClick={() => setColor(c.value)}
                  aria-label={c.label}
                  aria-pressed={color === c.value}
                  className={cn(
                    'h-8 w-8 rounded-full border-2 transition-transform duration-200 hover:scale-110',
                    color === c.value ? 'border-ink' : 'border-white/80'
                  )}
                  style={{ background: c.swatch }} />

                )}
              </div>
            </div>
            <div>
              <p className="mb-2 text-[11px] font-semibold uppercase tracking-[0.12em] text-ink-faint">Option</p>
              <div className="flex flex-wrap gap-2">
                {product.sizes.map((s) =>
                <button
                  key={s}
                  onClick={() => setSize(s)}
                  aria-pressed={size === s}
                  className={cn(
                    'rounded-xl px-3.5 py-2 text-[13px] font-medium transition',
                    size === s ? 'bg-ink text-white' : 'border border-white/70 bg-white/60 text-ink-muted hover:bg-white'
                  )}>
                  
                    {s}
                  </button>
                )}
              </div>
            </div>
          </div>

          <div className="mt-6 flex items-center gap-2 text-xs text-ink-muted">
            <TruckIcon className="h-4 w-4 text-emerald2" />
            {product.stock > 0 ? `${product.stock} in stock · same-day Nairobi delivery` : 'Out of stock — join the waitlist'}
          </div>

          <div className="mt-5 flex flex-wrap gap-2">
            <MagneticButton
              onClick={() => {
                addToCart(product.id, { color, size });
                onClose();
              }}
              disabled={product.stock === 0}>
              
              <ShoppingBagIcon className="h-4 w-4" /> Add to bag
            </MagneticButton>
            <MagneticButton variant="glass" onClick={() => toggleWishlist(product.id)}>
              <HeartIcon className={cn('h-4 w-4', saved && 'fill-rose-500 text-rose-500')} /> {saved ? 'Saved' : 'Wishlist'}
            </MagneticButton>
          </div>
          <Link
            to={`/product/${product.slug}`}
            onClick={onClose}
            className="mt-4 text-sm font-semibold text-electric hover:underline">
            
            View full details →
          </Link>
        </div>
      </div>
    </GlassModal>);

}