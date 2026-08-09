import React from 'react';
import { LockIcon } from 'lucide-react';
import { useStore } from '../../contexts/StoreContext';
import { getProductById } from '../../data/products';
import { formatKES } from '../../utils/format';
import { GlassCard } from '../ui/Glass';
import { MagneticButton } from '../ui/Button';
import { Badge } from '../ui/Primitives';

export function OrderSummary({
  showCheckoutButton = false,
  showItems = true



}: {showCheckoutButton?: boolean;showItems?: boolean;}) {
  const { cart, totals, coupon, shippingMethod } = useStore();

  return (
    <GlassCard className="p-6">
      <h2 className="font-display text-base font-semibold tracking-[-0.02em] text-ink">Order summary</h2>

      {showItems &&
      <ul className="mt-5 space-y-3">
          {cart.map((line) => {
          const p = getProductById(line.productId);
          if (!p) return null;
          return (
            <li key={line.productId} className="flex items-center gap-3">
                <img src={p.images[0]} alt="" className="h-12 w-12 rounded-xl object-cover" />
                <div className="min-w-0 flex-1">
                  <p className="truncate text-[13px] font-semibold text-ink">{p.name}</p>
                  <p className="text-[11px] text-ink-faint">
                    Qty {line.qty} · {line.size}
                  </p>
                </div>
                <span className="text-[13px] font-medium text-ink">{formatKES(p.price * line.qty)}</span>
              </li>);

        })}
        </ul>
      }

      <dl className="mt-5 space-y-2.5 border-t border-white/60 pt-5 text-sm">
        <Row label="Subtotal" value={formatKES(totals.subtotal)} />
        {totals.savings > 0 && <Row label="Product discounts" value={`− ${formatKES(totals.savings)}`} tone="emerald" />}
        {totals.couponValue > 0 && <Row label={`Coupon ${coupon}`} value={`− ${formatKES(totals.couponValue)}`} tone="emerald" />}
        <Row
          label={`Shipping · ${shippingMethod === 'pickup' ? 'Pickup' : shippingMethod === 'express' ? 'Express' : 'Standard'}`}
          value={totals.shipping === 0 ? 'Free' : formatKES(totals.shipping)} />
        
        <Row label="VAT (16%)" value={formatKES(totals.tax)} />
      </dl>

      <div className="mt-5 flex items-baseline justify-between border-t border-white/60 pt-5">
        <span className="text-sm font-semibold text-ink">Total due</span>
        <span className="font-display text-2xl font-semibold tracking-[-0.03em] text-ink">{formatKES(totals.total)}</span>
      </div>

      {showCheckoutButton &&
      <MagneticButton to="/checkout" size="lg" className="mt-5 w-full">
          Proceed to checkout
        </MagneticButton>
      }

      <div className="mt-5 flex flex-wrap items-center gap-2">
        <Badge tone="emerald">M-Pesa</Badge>
        <Badge tone="blue">Visa</Badge>
        <Badge tone="purple">Mastercard</Badge>
        <Badge tone="neutral">Bank transfer</Badge>
        <Badge tone="neutral">Cash on delivery</Badge>
      </div>
      <p className="mt-4 flex items-center gap-1.5 text-[11px] text-ink-faint">
        <LockIcon className="h-3 w-3" /> Encrypted checkout · PCI DSS compliant
      </p>
    </GlassCard>);

}

function Row({ label, value, tone }: {label: string;value: string;tone?: 'emerald';}) {
  return (
    <div className="flex items-center justify-between gap-4">
      <dt className="text-ink-muted">{label}</dt>
      <dd className={tone === 'emerald' ? 'font-semibold text-emerald2' : 'font-medium text-ink'}>{value}</dd>
    </div>);

}