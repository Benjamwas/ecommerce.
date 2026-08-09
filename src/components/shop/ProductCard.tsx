import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { EyeIcon, HeartIcon, ShoppingBagIcon } from 'lucide-react';
import { Product } from '../../types';
import { useStore } from '../../contexts/StoreContext';
import { cn, discountPercent, formatKES } from '../../utils/format';
import { GlassCard } from '../ui/Glass';
import { Badge, GradientBadge, Rating } from '../ui/Primitives';
import { QuickView } from './QuickView';

export function ProductCard({ product, compact = false }: {product: Product;compact?: boolean;}) {
  const { addToCart, toggleWishlist, wishlist } = useStore();
  const [quickView, setQuickView] = useState(false);
  const saved = wishlist.includes(product.id);
  const off = discountPercent(product.price, product.oldPrice);
  const soldOut = product.stock === 0;

  return (
    <>
      <GlassCard tilt hover className="group relative flex h-full flex-col overflow-hidden p-3.5">
        <div className="relative overflow-hidden rounded-[18px] bg-white/60">
          <Link to={`/product/${product.slug}`} className="block" aria-label={product.name}>
            <motion.img
              src={product.images[0]}
              alt={product.name}
              loading="lazy"
              className="aspect-[4/5] w-full object-cover"
              whileHover={{ scale: 1.07 }}
              transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }} />
            
          </Link>

          <div className="absolute left-3 top-3 flex flex-col items-start gap-1.5">
            {off && <GradientBadge>−{off}%</GradientBadge>}
            {product.tags.includes('new') && <Badge tone="cyan">New</Badge>}
            {soldOut && <Badge tone="rose">Sold out</Badge>}
          </div>

          <button
            onClick={() => toggleWishlist(product.id)}
            aria-label={saved ? `Remove ${product.name} from wishlist` : `Save ${product.name} to wishlist`}
            aria-pressed={saved}
            data-cursor="grow"
            className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-2xl border border-white/70 bg-white/70 backdrop-blur transition-all duration-300 hover:scale-110 active:scale-95">
            
            <HeartIcon className={cn('h-4 w-4 transition-colors', saved ? 'fill-rose-500 text-rose-500' : 'text-ink-muted')} />
          </button>

          {/* Floating action bar — rises on hover, always reachable on touch */}
          <div className="absolute inset-x-3 bottom-3 flex translate-y-3 gap-2 opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:translate-y-0 group-focus-within:opacity-100 max-md:translate-y-0 max-md:opacity-100">
            <button
              onClick={() => setQuickView(true)}
              data-cursor="grow"
              className="flex h-10 flex-1 items-center justify-center gap-1.5 rounded-2xl border border-white/70 bg-white/80 text-[13px] font-semibold text-ink backdrop-blur transition hover:bg-white">
              
              <EyeIcon className="h-3.5 w-3.5" /> Quick view
            </button>
            <button
              onClick={() => addToCart(product.id)}
              disabled={soldOut}
              aria-label={`Add ${product.name} to bag`}
              data-cursor="grow"
              className="flex h-10 w-10 items-center justify-center rounded-2xl bg-ink text-white transition hover:bg-black disabled:opacity-40">
              
              <ShoppingBagIcon className="h-4 w-4" />
            </button>
          </div>
        </div>

        <div className={cn('flex flex-1 flex-col px-1.5 pt-4', compact && 'pt-3')}>
          <div className="flex items-center justify-between gap-2">
            <span className="text-[11px] font-semibold uppercase tracking-[0.12em] text-ink-faint">{product.brand}</span>
            <Rating value={product.rating} />
          </div>
          <Link to={`/product/${product.slug}`} className="mt-1.5">
            <h3 className="font-display text-[15px] font-semibold tracking-[-0.01em] text-ink transition-colors group-hover:text-electric">
              {product.name}
            </h3>
          </Link>
          {!compact && <p className="mt-1 line-clamp-1 text-xs text-ink-muted">{product.tagline}</p>}
          <div className="mt-auto flex items-baseline gap-2 pt-3">
            <span className="font-display text-[17px] font-semibold text-ink">{formatKES(product.price)}</span>
            {product.oldPrice && <span className="text-xs text-ink-faint line-through">{formatKES(product.oldPrice)}</span>}
          </div>
        </div>
      </GlassCard>
      <QuickView product={product} open={quickView} onClose={() => setQuickView(false)} />
    </>);

}