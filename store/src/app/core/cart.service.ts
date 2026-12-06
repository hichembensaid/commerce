import { computed, Injectable, signal } from '@angular/core';

export interface CartItem {
  id: string;
  name: string;
  /** Prix unitaire en centimes. */
  price: number;
  image: string;
  url?: string;
  quantity: number;
}

export interface Order {
  id: string;
  createdAt: string;
  customer: { fullName: string; phone: string; email: string };
  shipping: { governorate: string; city: string; address: string; note: string };
  items: CartItem[];
  total: number;
}

const CART_KEY = 'suha-cart-v1';
const ORDER_KEY = 'suha-last-order-v1';
const MAX_QUANTITY = 99;

// Panier de démonstration, comme dans le site statique d'origine.
const DEMO_ITEMS: CartItem[] = [
  { id: 'ceramic-pot-set', name: 'Ceramic Pot Set', price: 1210, image: 'assets/img/product/11.png', quantity: 1 },
  { id: 'bluetooth-speaker', name: 'Bluetooth Speaker', price: 987, image: 'assets/img/product/14.png', quantity: 2 },
  { id: 'modern-gray-tops', name: 'Modern Gray Tops', price: 700, image: 'assets/img/product/10.png', quantity: 1 },
];

export function formatCents(cents: number): string {
  return `${(cents / 100).toFixed(2).replace('.', ',')} DT`;
}

function isValid(item: unknown): item is CartItem {
  const i = item as CartItem;
  return (
    !!i &&
    typeof i.id === 'string' &&
    typeof i.name === 'string' &&
    Number.isInteger(i.price) &&
    i.price >= 0 &&
    Number.isInteger(i.quantity) &&
    i.quantity > 0 &&
    i.quantity <= MAX_QUANTITY &&
    (i.url === undefined || (typeof i.url === 'string' && /^\/(?!\/)[^\\]*$/.test(i.url))) &&
    typeof i.image === 'string' &&
    /^(?:assets\/img\/(?:product|core-img)\/[\w.-]+|\/uploads\/[^\s]+|https?:\/\/[^\s]+)$/.test(i.image)
  );
}

/** Panier côté client (localStorage). Sera remplacé par un appel API plus tard. */
@Injectable({ providedIn: 'root' })
export class CartService {
  private readonly state = signal<CartItem[]>(this.load());

  readonly items = this.state.asReadonly();
  readonly count = computed(() => this.state().reduce((sum, item) => sum + item.quantity, 0));
  readonly subtotal = computed(() => this.state().reduce((sum, item) => sum + item.price * item.quantity, 0));
  readonly lastOrder = signal<Order | null>(this.loadOrder());

  add(item: Omit<CartItem, 'quantity'>, quantity = 1): void {
    this.update((items) => {
      const existing = items.find((i) => i.id === item.id);
      return existing
        ? items.map((i) => (i === existing ? { ...i, quantity: Math.min(MAX_QUANTITY, i.quantity + quantity) } : i))
        : [...items, { ...item, quantity: Math.min(MAX_QUANTITY, quantity) }];
    });
  }

  setQuantity(id: string, quantity: number): void {
    const value = Math.max(1, Math.min(MAX_QUANTITY, Math.floor(quantity) || 1));
    this.update((items) => items.map((i) => (i.id === id ? { ...i, quantity: value } : i)));
  }

  remove(id: string): void {
    this.update((items) => items.filter((i) => i.id !== id));
  }

  /** Enregistre la commande en local et vide le panier (aucun envoi pour l'instant). */
  placeOrder(details: Pick<Order, 'customer' | 'shipping'>): Order {
    const now = new Date();
    const pad = (n: number) => String(n).padStart(2, '0');
    const order: Order = {
      id: `CMD-${now.getFullYear()}${pad(now.getMonth() + 1)}${pad(now.getDate())}-${Math.floor(1000 + Math.random() * 9000)}`,
      createdAt: now.toISOString(),
      ...details,
      items: this.state(),
      total: this.subtotal(),
    };
    this.lastOrder.set(order);
    this.write(ORDER_KEY, order);
    this.update(() => []);
    return order;
  }

  private update(change: (items: CartItem[]) => CartItem[]): void {
    this.state.update(change);
    this.write(CART_KEY, this.state());
  }

  private load(): CartItem[] {
    try {
      const saved = localStorage.getItem(CART_KEY);
      if (saved === null) {
        return DEMO_ITEMS;
      }
      const parsed: unknown = JSON.parse(saved);
      return Array.isArray(parsed) && parsed.every(isValid) ? parsed : DEMO_ITEMS;
    } catch {
      return DEMO_ITEMS;
    }
  }

  private loadOrder(): Order | null {
    try {
      const parsed = JSON.parse(localStorage.getItem(ORDER_KEY) ?? 'null') as Order | null;
      return parsed && Array.isArray(parsed.items) && parsed.customer && parsed.shipping ? parsed : null;
    } catch {
      return null;
    }
  }

  private write(key: string, value: unknown): void {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {
      // Stockage indisponible : le panier reste valable pour la session en cours.
    }
  }
}
