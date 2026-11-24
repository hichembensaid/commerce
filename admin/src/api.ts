const API_URL = import.meta.env.VITE_API_URL ?? '';
const TOKEN_KEY = 'atelier-admin-jwt';

export type AdminUser = {
  id: number;
  username: string;
  email: string;
};

export type Entry = {
  id: number;
  documentId?: string;
  title?: string;
  name?: string;
  slug?: string;
  priceCents?: number;
  totalCents?: number;
  stockStatus?: string;
  image?: string;
  createdAt?: string;
  externalId?: string;
  orderStatus?: string;
  customer?: unknown;
  shipping?: unknown;
  items?: unknown;
  statusHistory?: unknown;
  categories?: unknown;
  [key: string]: unknown;
};

export type ResourceKey = 'products' | 'categories' | 'orders';

export const resources: Record<ResourceKey, { label: string; singular: string }> = {
  products: { label: 'Produits', singular: 'produit' },
  categories: { label: 'Catégories', singular: 'catégorie' },
  orders: { label: 'Commandes', singular: 'commande' },
};

export function getToken() {
  return sessionStorage.getItem(TOKEN_KEY);
}

export function clearToken() {
  sessionStorage.removeItem(TOKEN_KEY);
}

async function request(path: string, init: RequestInit, responseType: 'empty'): Promise<void>;
async function request<T>(path: string, init?: RequestInit): Promise<T>;
async function request<T>(path: string, init: RequestInit = {}, responseType?: 'empty'): Promise<T | void> {
  const token = getToken();
  const response = await fetch(`${API_URL}/api${path}`, {
    ...init,
    credentials: 'include',
    headers: {
      Accept: 'application/json',
      ...(init.body && !(init.body instanceof FormData) ? { 'Content-Type': 'application/json' } : {}),
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...init.headers,
    },
  });

  if (!response.ok) {
    if (response.status === 401) clearToken();
    const body = await response.json().catch(() => null);
    throw new Error(body?.error?.message ?? `Erreur API (${response.status})`);
  }

  if (responseType === 'empty') return;
  return response.json() as Promise<T>;
}

export async function login(identifier: string, password: string) {
  const response = await request<{ jwt: string; user: AdminUser }>('/auth/local', {
    method: 'POST',
    credentials: 'include',
    body: JSON.stringify({ identifier, password }),
  });
  sessionStorage.setItem(TOKEN_KEY, response.jwt);
  return response.user;
}

export function getCurrentUser() {
  return request<AdminUser>('/users/me');
}

export async function getEntries(resource: ResourceKey, page?: number, pageSize?: number, _categoryFilter?: string, categoryIds?: string[]) {
  let pagination = '';
  if (page && pageSize) {
    pagination = `&pagination[page]=${page}&pagination[pageSize]=${pageSize}`;
  } else {
    pagination = '&pagination[pageSize]=100';
  }
  let categoryQuery = '';
  if (resource === 'products' && categoryIds && categoryIds.length > 0) {
    const idsFilter = categoryIds.map((id, i) => `&filters[$or][${i}][categories][documentId][$eq]=${id}`).join('');
    categoryQuery = idsFilter;
  }
  const response = await request<{ data: Entry[]; meta?: { pagination?: { total: number; pageCount: number } } }>(
    `/${resource}?sort=createdAt:desc${pagination}${categoryQuery}${resource === 'products' ? '&populate[categories][populate][0]=parent' : resource === 'categories' ? '&populate[parent]=true' : ''}`,
  );
  return { data: response.data, total: response.meta?.pagination?.total ?? response.data.length };
}

export async function uploadImages(files: File[], folder?: 'category' | 'product'): Promise<string[]> {
  const body = new FormData();
  for (const file of files) body.append('files', file);
  const uploaded = await request<{ url: string }[]>(folder ? `/upload?mediaFolder=${folder}` : '/upload', { method: 'POST', body });
  if (!Array.isArray(uploaded) || uploaded.length !== files.length
    || uploaded.some((file) => !file || typeof file.url !== 'string' || !file.url)) {
    throw new Error('Réponse d\'upload invalide : vérifiez les fichiers dans la médiathèque Strapi avant de réessayer.');
  }
  return uploaded.map((file) => file.url);
}

export async function createEntry(resource: ResourceKey, data: Record<string, unknown>) {
  return request<{ data: Entry }>(`/${resource}`, {
    method: 'POST',
    body: JSON.stringify({ data }),
  });
}

export async function updateEntry(resource: ResourceKey, entry: Entry, data: Record<string, unknown>) {
  const identifier = entry.documentId ?? entry.id;
  return request<{ data: Entry }>(`/${resource}/${encodeURIComponent(String(identifier))}`, {
    method: 'PUT',
    body: JSON.stringify({ data }),
  });
}

export async function deleteEntry(resource: ResourceKey, entry: Entry) {
  const identifier = entry.documentId ?? entry.id;
  return request(`/${resource}/${encodeURIComponent(String(identifier))}`, {
    method: 'DELETE',
  }, 'empty');
}

export function getOverview() {
  return Promise.all([
    getEntries('products'),
    getEntries('categories'),
    getEntries('orders'),
  ]).then((results) => results.map((r) => r.data));
}