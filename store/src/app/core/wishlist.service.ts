import { Injectable, signal } from '@angular/core';

const KEY = 'lart-wishlist-v1';

// Favoris de démonstration de la page « Mes favoris » d'origine.
const DEMO = ['nescafe-coffee-jar', 'modern-office-chair', 'beach-sunglasses', 'meow-mix-cat-food'];

/** Favoris côté client (localStorage). Sera remplacé par un appel API plus tard. */
@Injectable({ providedIn: 'root' })
export class WishlistService {
  private readonly state = signal<string[]>(this.load());

  readonly ids = this.state.asReadonly();

  has(id: string): boolean {
    return this.state().includes(id);
  }

  toggle(id: string): void {
    this.state.update((ids) => (ids.includes(id) ? ids.filter((i) => i !== id) : [...ids, id]));
    try {
      localStorage.setItem(KEY, JSON.stringify(this.state()));
    } catch {
      // Stockage indisponible : les favoris restent valables pour la session.
    }
  }

  private load(): string[] {
    try {
      const parsed: unknown = JSON.parse(localStorage.getItem(KEY) ?? 'null');
      return Array.isArray(parsed) && parsed.every((v) => typeof v === 'string') ? parsed : DEMO;
    } catch {
      return DEMO;
    }
  }
}
