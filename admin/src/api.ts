import { ApiError } from './apiError';

const API_URL = import.meta.env.VITE_API_URL ?? '';
let accessToken: string | null = null;
let refreshPromise: Promise<string> | null = null;

export type AdminUser = { id: number; username: string; email: string };
export type Entry = {
  id: number; documentId?: string; title?: string; name?: string; slug?: string;
  priceCents?: number; originalPriceCents?: number; subtotalCents?: number; totalCents?: number;
  stockStatus?: string; image?: string; images?: unknown; tags?: unknown;
  createdAt?: string; updatedAt?: string; externalId?: string; orderStatus?: string;
  paymentMethod?: unknown; paymentStatus?: unknown; customer?: unknown; shipping?: unknown;
  items?: unknown; statusHistory?: unknown; categories?: unknown; parent?: unknown;
  isActive?: boolean; sortOrder?: unknown; metaTitle?: unknown; metaDescription?: unknown;
  [key: string]: unknown;
};
export type ResourceKey = 'products' | 'categories' | 'orders';
export const resources: Record<ResourceKey, { label: string; singular: string }> = {
  products: { label: 'Produits', singular: 'produit' },
  categories: { label: 'Catégories', singular: 'catégorie' },
  orders: { label: 'Commandes', singular: 'commande' },
};
export type Pagination = { page: number; pageSize: number; pageCount: number; total: number };
export type PagedEntries = { data: Entry[]; pagination: Pagination };

export function getToken() { return accessToken; }
export function clearToken() { accessToken = null; }

async function readApiError(response: Response): Promise<ApiError> {
  const body = await response.json().catch(() => null);
  return new ApiError(response.status, body?.error?.message ?? `Erreur API (${response.status})`, body?.error?.code);
}

async function refreshAccessToken(): Promise<string> {
  if (!refreshPromise) {
    refreshPromise = fetch(`${API_URL}/api/auth/refresh`, {
      method: 'POST', credentials: 'include', headers: { Accept: 'application/json' },
    }).then(async (response) => {
      if (!response.ok) throw await readApiError(response);
      const body = await response.json() as { jwt: string }; accessToken = body.jwt; return body.jwt;
    }).finally(() => { refreshPromise = null; });
  }
  return refreshPromise;
}

async function request(path: string, init: RequestInit, responseType: 'empty'): Promise<void>;
async function request<T>(path: string, init?: RequestInit): Promise<T>;
async function request<T>(path: string, init: RequestInit = {}, responseType?: 'empty'): Promise<T | void> {
  async function execute() {
    const token = getToken();
    return fetch(`${API_URL}/api${path}`, {
      ...init,
      credentials: 'include',
      headers: {
        Accept: 'application/json',
        ...(init.body && !(init.body instanceof FormData) ? { 'Content-Type': 'application/json' } : {}),
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
        ...init.headers,
      },
    });
  }

  let response = await execute();
  if (response.status === 401 && path !== '/auth/local' && path !== '/auth/refresh') {
    try { accessToken = await refreshAccessToken(); response = await execute(); }
    catch { clearToken(); throw await readApiError(response); }
  }
  if (!response.ok) { if (response.status === 401) clearToken(); throw await readApiError(response); }
  if (responseType === 'empty') return;
  return response.json() as Promise<T>;
}

export async function login(identifier: string, password: string) {
  const response = await request<{ jwt: string; user: AdminUser }>('/auth/local', {
    method: 'POST', credentials: 'include', body: JSON.stringify({ identifier, password }),
  });
  accessToken = response.jwt;
  return response.user;
}

export async function logout() {
  await request('/auth/logout', { method: 'POST', body: JSON.stringify({}) }).catch(() => undefined);
  clearToken();
}

export function getCurrentUser() { return request<AdminUser>('/users/me'); }

export async function getEntriesPaged(resource: ResourceKey, options: { page?: number; pageSize?: number; search?: string; status?: string; parent?: string } = {}): Promise<PagedEntries> {
  const page = options.page ?? 1;
  const pageSize = options.pageSize ?? 10;
  const params = new URLSearchParams({
    'pagination[page]': String(page), 'pagination[pageSize]': String(pageSize),
    sort: 'createdAt:desc',
  });
  if (options.search?.trim()) params.set('_q', options.search.trim());
  if (resource === 'orders' && options.status && options.status !== 'all') params.set('filters[orderStatus][$eq]', options.status);
  if (options.parent && options.parent !== 'all') {
    if (resource === 'categories' && options.parent === 'root') params.set('categoryRoot', 'true');
    else params.set(resource === 'products' ? 'categoryDocumentId' : 'parentDocumentId', options.parent);
  }
  if (resource === 'products') params.set('populate[categories][populate][0]', 'parent');
  if (resource === 'categories') params.set('populate[parent]', 'true');
  const response = await request<{ data: Entry[]; meta: { pagination: Pagination } }>(`/${resource}?${params}`);
  return { data: response.data, pagination: response.meta.pagination };
}

export async function getEntries(resource: ResourceKey) {
  const result = await getEntriesPaged(resource, { pageSize: 100 });
  return result.data;
}

export async function uploadImages(files: File[], folder?: 'category' | 'product'): Promise<string[]> {
  const body = new FormData();
  for (const file of files) body.append('files', file);
  const uploaded = await request<{ url: string }[]>(folder ? `/upload?mediaFolder=${folder}` : '/upload', { method: 'POST', body });
  if (!Array.isArray(uploaded) || uploaded.length !== files.length || uploaded.some((file) => !file || typeof file.url !== 'string' || !file.url)) {
    throw new ApiError(500, 'Réponse d’upload invalide : vérifiez les fichiers dans la médiathèque Strapi avant de réessayer.');
  }
  return uploaded.map((file) => file.url);
}

export async function createEntry(resource: ResourceKey, data: Record<string, unknown>) {
  return request<{ data: Entry }>(`/${resource}`, { method: 'POST', body: JSON.stringify({ data }) });
}
export async function getEntry(resource: ResourceKey, entry: Entry) {
  const identifier = entry.documentId ?? entry.id;
  return request<{ data: Entry }>(`/${resource}/${encodeURIComponent(String(identifier))}?populate[parent]=true`);
}

export async function updateEntry(resource: ResourceKey, entry: Entry, data: Record<string, unknown>) {
  const identifier = entry.documentId ?? entry.id;
  return request<{ data: Entry }>(`/${resource}/${encodeURIComponent(String(identifier))}`, { method: 'PUT', body: JSON.stringify({ data }) });
}
export async function deleteEntry(resource: ResourceKey, entry: Entry) {
  const identifier = entry.documentId ?? entry.id;
  await request(`/${resource}/${encodeURIComponent(String(identifier))}`, { method: 'DELETE' }, 'empty');
}

export function getOverview() {
  return Promise.all([getEntries('products'), getEntries('categories'), getEntries('orders')]);
}
