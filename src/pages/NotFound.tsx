import React from 'react';
import { CompassIcon } from 'lucide-react';
import { GlassCard } from '../components/ui/Glass';
import { MagneticButton } from '../components/ui/Button';

export function NotFound() {
  return (
    <div className="mx-auto flex w-full max-w-3xl items-center px-4 py-24 sm:px-6">
      <GlassCard className="w-full p-10 text-center sm:p-14">
        <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-3xl bg-white shadow-soft">
          <CompassIcon className="h-6 w-6 text-electric" />
        </span>
        <p className="mt-6 font-display text-6xl font-semibold tracking-[-0.05em] text-ink">404</p>
        <h1 className="mt-3 font-display text-xl font-semibold tracking-[-0.02em] text-ink">This page went off-catalogue</h1>
        <p className="mx-auto mt-3 max-w-sm text-sm leading-relaxed text-ink-muted">
          The link may be old, or the product has been retired. The shop is one tap away.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <MagneticButton to="/shop" size="lg">
            Browse the shop
          </MagneticButton>
          <MagneticButton to="/" variant="glass" size="lg">
            Back home
          </MagneticButton>
        </div>
      </GlassCard>
    </div>);

}