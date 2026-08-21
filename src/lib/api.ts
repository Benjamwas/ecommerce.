const API_BASE = import.meta.env.VITE_API_URL || '';

export class ApiError extends Error {
  status: number;
  constructor(status: number, message: string) {
    super(message);
    this.status = status;
    this.name = 'ApiError';
  }
}

export async function api<T>(path: string, opts?: RequestInit, token?: string | null): Promise<T> {
  const headers: Record<string, string> = { 'Content-Type': 'application/json' };
  if (opts?.headers) Object.assign(headers, opts.headers);
  if (token) headers['Authorization'] = `Bearer ${token}`;
  const res = await fetch(`${API_BASE}${path}`, { headers, ...opts });
  if (!res.ok) {
    const body = await res.text().catch(() => '');
    throw new ApiError(res.status, body || `API ${res.status}`);
  }
  return res.json();
}

export function get<T>(path: string, token?: string): Promise<T> {
  return api<T>(path, undefined, token);
}

export function post<T>(path: string, body: unknown, token?: string | null): Promise<T> {
  return api<T>(path, { method: 'POST', body: JSON.stringify(body) }, token);
}

export function put<T>(path: string, body: unknown, token?: string): Promise<T> {
  return api<T>(path, { method: 'PUT', body: JSON.stringify(body) }, token);
}

export function del<T>(path: string, token?: string): Promise<T> {
  return api<T>(path, { method: 'DELETE' }, token);
}
