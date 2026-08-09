import React from 'react';
import { HeartIcon } from 'lucide-react';
import { useStore } from '../../contexts/StoreContext';
import { getProductById } from '../../data/products';
import { ProductCard } from '../../components/shop/ProductCard';
import { EmptyState } from '../../components/ui/Feedback';
import { MagneticButton } from '../../components/ui/Button';
import { GlassCard } from '../../components/ui/Glass';

export function AccountWishlist() {
  const { wishlist } = useStore();
  const items = wishlist.map(getProductById).filter(Boolean);

  if (items.length === 0) {
    return (
      <EmptyState
        icon={<HeartIcon className="h-6 w-6" />}
        title="Your wishlist is empty"
        description="Tap the heart on any product to keep it here for later."
        action={
        <MagneticButton to="/shop" size="sm">
            Find something you love
          </MagneticButton>
        } />);


  }

  return (
    <div className="space-y-4">
      <GlassCard className="flex flex-wrap items-center justify-between gap-3 p-5">
        <div>
          <h2 className="font-display text-base font-semibold tracking-[-0.02em] text-ink">Saved for later</h2>
          <p className="mt-0.5 text-sm text-ink-muted">{items.length} products · we alert you when they go on sale</p>
        </div>
        <MagneticButton to="/shop" variant="glass" size="sm">
          Keep browsing
        </MagneticButton>
      </GlassCard>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {items.map((p) => p && <ProductCard key={p.id} product={p} compact />)}
      </div>
    </div>);

}