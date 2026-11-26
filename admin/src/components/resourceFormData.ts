import type { Entry, ResourceKey } from '../api';
import { imageUrls, type FieldValue } from './formFields';
import { categoryParentId } from './resourceUtils';

export function initialFormValues(resource: ResourceKey, entry?: Entry): Record<string, FieldValue> {
  const data: Partial<Entry> = entry ?? {};
  const value = (key: string) => data[key] == null ? '' : String(data[key]);

  if (resource === 'products') return {
    title: value('title'), slug: value('slug'), externalId: value('externalId'),
    price: centsToEuros(data.priceCents), originalPrice: centsToEuros(data.originalPriceCents),
    stockStatus: value('stockStatus') || 'in_stock', image: value('image'),
    images: Array.isArray(data.images) ? data.images.join('\n') : '',
    tags: Array.isArray(data.tags) ? data.tags.join(', ') : '',
    description: value('description'),
    metaTitle: value('metaTitle'), metaDescription: value('metaDescription'),
  };

  if (resource === 'categories') return {
    name: value('name'), nameFr: value('nameFr'), slug: value('slug'),
    parent: categoryParentId(data), externalId: value('externalId'), sortOrder: value('sortOrder') || '0',
    image: value('image'), description: value('description'), isActive: data.isActive !== false,
    metaTitle: value('metaTitle'), metaDescription: value('metaDescription'),
  };

  return {
    externalId: value('externalId'), orderStatus: value('orderStatus') || 'pending',
    paymentMethod: value('paymentMethod'), subtotal: centsToEuros(data.subtotalCents),
    total: centsToEuros(data.totalCents), customer: jsonText(data.customer, {}),
    shipping: jsonText(data.shipping, {}), items: jsonText(data.items, []),
  };
}

function centsToEuros(cents: unknown) {
  return typeof cents === 'number' ? (cents / 100).toFixed(2) : '';
}

function jsonText(value: unknown, fallback: unknown) {
  return JSON.stringify(value ?? fallback, null, 2);
}

export function formData(resource: ResourceKey, values: Record<string, FieldValue>, selectedCategories: string[]): Record<string, unknown> {
  const optionalString = (name: string) => {
    const value = String(values[name] ?? '').trim();
    return value || null;
  };
  const euros = (name: string) => {
    const raw = String(values[name] ?? '').trim();
    if (!raw) return null;
    const amount = Number(raw);
    if (!Number.isFinite(amount) || amount < 0) throw new Error(`Le champ « ${name} » doit être un montant valide.`);
    return Math.round(amount * 100);
  };

  if (resource === 'products') return {
    title: String(values.title ?? '').trim(),
    slug: optionalString('slug'), externalId: optionalString('externalId'),
    description: optionalString('description'), metaTitle: optionalString('metaTitle'),
    metaDescription: optionalString('metaDescription'), image: optionalString('image'),
    images: imageUrls(values.images), priceCents: euros('price'),
    originalPriceCents: euros('originalPrice'), stockStatus: values.stockStatus,
    tags: String(values.tags ?? '').split(',').map((tag) => tag.trim()).filter(Boolean),
    categories: { set: selectedCategories },
  };

  if (resource === 'categories') return {
    name: String(values.name ?? '').trim(), nameFr: optionalString('nameFr'),
    parent: optionalString('parent'), slug: optionalString('slug'), externalId: optionalString('externalId'),
    description: optionalString('description'), metaTitle: optionalString('metaTitle'),
    metaDescription: optionalString('metaDescription'), image: optionalString('image'),
    sortOrder: Number(values.sortOrder || 0), isActive: Boolean(values.isActive),
  };

  return { orderStatus: values.orderStatus };
}
