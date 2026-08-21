import { useState, useEffect, useCallback } from 'react';
import { get } from './api';

function getToken(): string | null {
  try { return localStorage.getItem('delish_admin_token'); } catch { return null; }
}

function authedGet<T>(path: string): Promise<T> {
  return get<T>(path, getToken() || undefined);
}

interface UseQueryResult<T> {
  data: T | null;
  loading: boolean;
  error: string | null;
  refetch: () => void;
}

export function useQuery<T>(path: string, deps: unknown[] = []): UseQueryResult<T> {
  const [data, setData] = useState<T | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [tick, setTick] = useState(0);

  const refetch = useCallback(() => setTick((t) => t + 1), []);

  useEffect(() => {
    let cancelled = false;
    if (!path) { setLoading(false); return; }
    setLoading(true);
    setError(null);
    const isPublic = path.startsWith('/api/public') || path.startsWith('/api/auth');
    const fetcher = isPublic ? get<T>(path) : authedGet<T>(path);
    fetcher
      .then((d) => { if (!cancelled) setData(d); })
      .catch((e) => { if (!cancelled) setError(e.message); })
      .finally(() => { if (!cancelled) setLoading(false); });
    return () => { cancelled = true; };
  }, [path, tick, ...deps]);

  return { data, loading, error, refetch };
}

export function useMutation<TArg, TRes>(fn: (arg: TArg) => Promise<TRes>) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const mutate = useCallback(async (arg: TArg): Promise<TRes | null> => {
    setLoading(true);
    setError(null);
    try {
      const result = await fn(arg);
      return result;
    } catch (e: any) {
      setError(e.message);
      return null;
    } finally {
      setLoading(false);
    }
  }, []);

  return { mutate, loading, error };
}

export function useProducts(params?: { status?: string; search?: string; category?: string; page?: number }) {
  const qs = new URLSearchParams();
  if (params?.status && params.status !== 'all') qs.set('status', params.status);
  if (params?.search) qs.set('search', params.search);
  if (params?.category) qs.set('category', params.category);
  if (params?.page) qs.set('page', String(params.page));
  const q = qs.toString();
  return useQuery<{ items: any[]; total: number }>(`/api/products${q ? `?${q}` : ''}`);
}

export function useProduct(id: string | null) {
  return useQuery<any>(id ? `/api/products/${id}` : '', [id]);
}

export function useCategories() {
  return useQuery<any[]>('/api/categories');
}

export function useOrders(params?: { status?: string; search?: string }) {
  const qs = new URLSearchParams();
  if (params?.status && params.status !== 'all') qs.set('status', params.status);
  if (params?.search) qs.set('search', params.search);
  const q = qs.toString();
  return useQuery<{ items: any[]; total: number }>(`/api/orders${q ? `?${q}` : ''}`);
}

export function useCustomers() {
  return useQuery<{ items: any[]; total: number }>('/api/customers');
}

export function useReviews(params?: { status?: string }) {
  const qs = new URLSearchParams();
  if (params?.status && params.status !== 'all') qs.set('status', params.status);
  const q = qs.toString();
  return useQuery<{ items: any[]; total: number }>(`/api/reviews${q ? `?${q}` : ''}`);
}

export function useDiscounts() {
  return useQuery<{ items: any[]; total: number }>('/api/discounts');
}

export function useInventory() {
  return useQuery<any[]>('/api/inventory');
}

export function useInventoryHistory() {
  return useQuery<{ items: any[]; total: number }>('/api/inventory/history');
}

export function useWarehouses() {
  return useQuery<any[]>('/api/inventory/warehouses');
}

export function useMedia() {
  return useQuery<{ items: any[]; total: number }>('/api/media');
}

export function useBanners() {
  return useQuery<any[]>('/api/content/banners');
}

export function usePages() {
  return useQuery<any[]>('/api/content/pages');
}

export function useBlogs() {
  return useQuery<any[]>('/api/content/blogs');
}

export function useDashboard() {
  return useQuery<any>('/api/analytics/dashboard');
}

export function useRevenue() {
  return useQuery<any[]>('/api/analytics/revenue');
}

export function useTraffic() {
  return useQuery<any[]>('/api/analytics/traffic');
}

export function useTopProducts() {
  return useQuery<any[]>('/api/analytics/top-products');
}

export function useChannelSplit() {
  return useQuery<any[]>('/api/analytics/channel-split');
}

export function useNotifications() {
  return useQuery<any[]>('/api/content/announcements');
}

export function useMpesaTransactions() {
  return useQuery<{ items: any[]; total: number }>('/api/mpesa/transactions');
}

export function usePublicProducts(params?: { category?: string; sort?: string; band?: string; deals?: boolean; inStock?: boolean }) {
  const qs = new URLSearchParams();
  if (params?.category) qs.set('category', params.category);
  if (params?.sort) qs.set('sort', params.sort);
  if (params?.band && params.band !== 'any') qs.set('band', params.band);
  if (params?.deals) qs.set('deals', 'true');
  if (params?.inStock) qs.set('inStock', 'true');
  const q = qs.toString();
  return useQuery<{ items: any[]; total: number }>(`/api/public/products${q ? `?${q}` : ''}`);
}

export function usePublicProduct(slug: string | null) {
  return useQuery<any>(slug ? `/api/public/products/${slug}` : '', [slug]);
}

export function usePublicCategories() {
  return useQuery<any[]>('/api/public/categories');
}

export function useFeaturedProducts() {
  return useQuery<any[]>('/api/public/featured');
}

export function useDealProducts() {
  return useQuery<any[]>('/api/public/deals');
}

export function useNewArrivals() {
  return useQuery<any[]>('/api/public/new-arrivals');
}

export function usePublicReviews(productId: string | null) {
  return useQuery<any[]>(productId ? `/api/public/reviews/${productId}` : '', [productId]);
}
