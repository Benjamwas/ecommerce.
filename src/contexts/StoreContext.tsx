import React, { createContext, useCallback, useContext, useMemo, useState } from 'react';
import { CartLine, ToastMessage } from '../types';
import { getProductById, products } from '../data/products';
import { discounts } from '../data/commerce';

interface Totals {
  subtotal: number;
  savings: number;
  couponValue: number;
  shipping: number;
  tax: number;
  total: number;
}

interface StoreValue {
  cart: CartLine[];
  wishlist: string[];
  coupon: string | null;
  cartOpen: boolean;
  searchOpen: boolean;
  toasts: ToastMessage[];
  itemCount: number;
  totals: Totals;
  shippingMethod: 'standard' | 'express' | 'pickup';
  setShippingMethod: (m: 'standard' | 'express' | 'pickup') => void;
  addToCart: (productId: string, opts?: {qty?: number;color?: string;size?: string;silent?: boolean;}) => void;
  updateQty: (productId: string, qty: number) => void;
  removeFromCart: (productId: string) => void;
  clearCart: () => void;
  toggleWishlist: (productId: string) => void;
  applyCoupon: (code: string) => boolean;
  removeCoupon: () => void;
  setCartOpen: (open: boolean) => void;
  setSearchOpen: (open: boolean) => void;
  toast: (t: Omit<ToastMessage, 'id'>) => void;
  dismissToast: (id: string) => void;
}

const StoreContext = createContext<StoreValue | null>(null);

const SHIPPING_RATES = { standard: 350, express: 900, pickup: 0 };

export function StoreProvider({ children }: {children: React.ReactNode;}) {
  const [cart, setCart] = useState<CartLine[]>([
  { productId: 'p2', qty: 1, color: 'frost', size: 'One size' },
  { productId: 'p8', qty: 2, color: 'ml30', size: '30 ml' }]
  );
  const [wishlist, setWishlist] = useState<string[]>(['p1', 'p6']);
  const [coupon, setCoupon] = useState<string | null>(null);
  const [cartOpen, setCartOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [toasts, setToasts] = useState<ToastMessage[]>([]);
  const [shippingMethod, setShippingMethod] = useState<'standard' | 'express' | 'pickup'>('standard');

  const dismissToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const toast = useCallback(
    (t: Omit<ToastMessage, 'id'>) => {
      const id = Math.random().toString(36).slice(2);
      setToasts((prev) => [...prev.slice(-2), { ...t, id }]);
      window.setTimeout(() => dismissToast(id), 3800);
    },
    [dismissToast]
  );

  const addToCart: StoreValue['addToCart'] = useCallback(
    (productId, opts) => {
      const product = getProductById(productId);
      if (!product) return;
      setCart((prev) => {
        const existing = prev.find((l) => l.productId === productId);
        if (existing) {
          return prev.map((l) => l.productId === productId ? { ...l, qty: l.qty + (opts?.qty ?? 1) } : l);
        }
        return [
        ...prev,
        {
          productId,
          qty: opts?.qty ?? 1,
          color: opts?.color ?? product.colors[0]?.value,
          size: opts?.size ?? product.sizes[0]
        }];

      });
      if (!opts?.silent) {
        toast({ title: 'Added to bag', description: product.name, variant: 'success' });
      }
    },
    [toast]
  );

  const updateQty = useCallback((productId: string, qty: number) => {
    setCart((prev) =>
    qty <= 0 ? prev.filter((l) => l.productId !== productId) : prev.map((l) => l.productId === productId ? { ...l, qty } : l)
    );
  }, []);

  const removeFromCart = useCallback(
    (productId: string) => {
      setCart((prev) => prev.filter((l) => l.productId !== productId));
      toast({ title: 'Removed from bag', variant: 'info' });
    },
    [toast]
  );

  const clearCart = useCallback(() => setCart([]), []);

  const toggleWishlist = useCallback(
    (productId: string) => {
      const product = products.find((p) => p.id === productId);
      setWishlist((prev) => {
        const has = prev.includes(productId);
        toast({
          title: has ? 'Removed from wishlist' : 'Saved to wishlist',
          description: product?.name,
          variant: has ? 'info' : 'success'
        });
        return has ? prev.filter((id) => id !== productId) : [...prev, productId];
      });
    },
    [toast]
  );

  const applyCoupon = useCallback(
    (code: string) => {
      const found = discounts.find((d) => d.code.toLowerCase() === code.trim().toLowerCase() && d.status === 'active');
      if (found) {
        setCoupon(found.code);
        toast({ title: `${found.code} applied`, description: found.value, variant: 'success' });
        return true;
      }
      toast({ title: 'Coupon not recognised', description: 'Check the code and try again', variant: 'error' });
      return false;
    },
    [toast]
  );

  const removeCoupon = useCallback(() => setCoupon(null), []);

  const totals = useMemo<Totals>(() => {
    let subtotal = 0;
    let savings = 0;
    cart.forEach((line) => {
      const p = getProductById(line.productId);
      if (!p) return;
      subtotal += p.price * line.qty;
      if (p.oldPrice) savings += (p.oldPrice - p.price) * line.qty;
    });
    const active = discounts.find((d) => d.code === coupon);
    let couponValue = 0;
    if (active) {
      if (active.type === 'Percentage') couponValue = Math.round(subtotal * (parseInt(active.value, 10) / 100));else
      if (active.type === 'Fixed') couponValue = 2000;else
      couponValue = 500;
    }
    const shipping = cart.length ? SHIPPING_RATES[shippingMethod] : 0;
    const taxable = Math.max(subtotal - couponValue, 0);
    const tax = Math.round(taxable * 0.16);
    return { subtotal, savings, couponValue, shipping, tax, total: taxable + shipping + tax };
  }, [cart, coupon, shippingMethod]);

  const itemCount = cart.reduce((sum, l) => sum + l.qty, 0);

  const value: StoreValue = {
    cart,
    wishlist,
    coupon,
    cartOpen,
    searchOpen,
    toasts,
    itemCount,
    totals,
    shippingMethod,
    setShippingMethod,
    addToCart,
    updateQty,
    removeFromCart,
    clearCart,
    toggleWishlist,
    applyCoupon,
    removeCoupon,
    setCartOpen,
    setSearchOpen,
    toast,
    dismissToast
  };

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useStore(): StoreValue {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error('useStore must be used inside StoreProvider');
  return ctx;
}