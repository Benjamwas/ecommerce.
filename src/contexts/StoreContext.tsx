import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { CartLine, ToastMessage } from '../types';
import { get } from '../lib/api';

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
  addToCart: (productId: string, opts?: { qty?: number; color?: string; size?: string; silent?: boolean }) => void;
  updateQty: (productId: string, qty: number) => void;
  removeFromCart: (productId: string) => void;
  clearCart: () => void;
  toggleWishlist: (productId: string) => void;
  applyCoupon: (code: string) => Promise<boolean>;
  removeCoupon: () => void;
  setCartOpen: (open: boolean) => void;
  setSearchOpen: (open: boolean) => void;
  toast: (t: Omit<ToastMessage, 'id'>) => void;
  dismissToast: (id: string) => void;
}

const StoreContext = createContext<StoreValue | null>(null);

const SHIPPING_RATES = { standard: 350, express: 900, pickup: 0 };

function loadCart(): CartLine[] {
  try { return JSON.parse(localStorage.getItem('delish_cart') || '[]'); } catch { return []; }
}
function loadWishlist(): string[] {
  try { return JSON.parse(localStorage.getItem('delish_wishlist') || '[]'); } catch { return []; }
}

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [cart, setCart] = useState<CartLine[]>(loadCart);
  const [wishlist, setWishlist] = useState<string[]>(loadWishlist);
  const [coupon, setCoupon] = useState<string | null>(null);
  const [cartOpen, setCartOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [toasts, setToasts] = useState<ToastMessage[]>([]);
  const [shippingMethod, setShippingMethod] = useState<'standard' | 'express' | 'pickup'>('standard');
  const [productCache, setProductCache] = useState<Record<string, any>>({});

  useEffect(() => { localStorage.setItem('delish_cart', JSON.stringify(cart)); }, [cart]);
  useEffect(() => { localStorage.setItem('delish_wishlist', JSON.stringify(wishlist)); }, [wishlist]);

  const fetchProducts = useCallback(async (ids: string[]) => {
    const missing = ids.filter((id) => !productCache[id]);
    if (missing.length === 0) return;
    const results = await Promise.allSettled(
      missing.map((id) => get<any>(`/products/${id}`))
    );
    const next: Record<string, any> = {};
    results.forEach((r) => { if (r.status === 'fulfilled' && r.value) next[r.value.id] = r.value; });
    if (Object.keys(next).length) setProductCache((prev) => ({ ...prev, ...next }));
  }, [productCache]);

  useEffect(() => {
    const ids = cart.map((l) => l.productId).filter((id) => !productCache[id]);
    if (ids.length) fetchProducts(ids);
  }, [cart, fetchProducts]);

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
      setCart((prev) => {
        const existing = prev.find((l) => l.productId === productId);
        if (existing) {
          return prev.map((l) => l.productId === productId ? { ...l, qty: l.qty + (opts?.qty ?? 1) } : l);
        }
        return [...prev, { productId, qty: opts?.qty ?? 1, color: opts?.color || '', size: opts?.size || '' }];
      });
      const p = productCache[productId];
      if (!opts?.silent) {
        toast({ title: 'Added to bag', description: p?.name || 'Item', variant: 'success' });
      }
    },
    [toast, productCache]
  );

  const updateQty = useCallback((productId: string, qty: number) => {
    setCart((prev) => qty <= 0 ? prev.filter((l) => l.productId !== productId) : prev.map((l) => l.productId === productId ? { ...l, qty } : l));
  }, []);

  const removeFromCart = useCallback((productId: string) => {
    setCart((prev) => prev.filter((l) => l.productId !== productId));
    toast({ title: 'Removed from bag', variant: 'info' });
  }, [toast]);

  const clearCart = useCallback(() => setCart([]), []);

  const toggleWishlist = useCallback(
    (productId: string) => {
      const p = productCache[productId];
      setWishlist((prev) => {
        const has = prev.includes(productId);
        toast({
          title: has ? 'Removed from wishlist' : 'Saved to wishlist',
          description: p?.name,
          variant: has ? 'info' : 'success',
        });
        return has ? prev.filter((id) => id !== productId) : [...prev, productId];
      });
    },
    [toast, productCache]
  );

  const applyCoupon = useCallback(
    async (code: string) => {
      try {
        const found = await get<any>(`/discounts/validate?code=${encodeURIComponent(code.trim())}`);
        if (found?.valid) {
          setCoupon(code.trim());
          toast({ title: `${code.trim()} applied`, description: found.discount?.value || 'Discount applied', variant: 'success' });
          return true;
        }
      } catch {}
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
      const p = productCache[line.productId];
      if (!p) return;
      subtotal += (p.price || 0) * line.qty;
      if (p.old_price) savings += (p.old_price - p.price) * line.qty;
    });
    let couponValue = 0;
    if (coupon) {
      couponValue = Math.round(subtotal * 0.1);
    }
    const shipping = cart.length ? SHIPPING_RATES[shippingMethod] : 0;
    const taxable = Math.max(subtotal - couponValue, 0);
    const tax = Math.round(taxable * 0.16);
    return { subtotal, savings, couponValue, shipping, tax, total: taxable + shipping + tax };
  }, [cart, coupon, shippingMethod, productCache]);

  const itemCount = cart.reduce((sum, l) => sum + l.qty, 0);

  const value: StoreValue = {
    cart, wishlist, coupon, cartOpen, searchOpen, toasts, itemCount, totals, shippingMethod,
    setShippingMethod, addToCart, updateQty, removeFromCart, clearCart, toggleWishlist,
    applyCoupon, removeCoupon, setCartOpen, setSearchOpen, toast, dismissToast,
  };

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useStore(): StoreValue {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error('useStore must be used inside StoreProvider');
  return ctx;
}
