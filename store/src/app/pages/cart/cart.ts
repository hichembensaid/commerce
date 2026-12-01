import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CartService, formatCents } from '../../core/cart.service';

@Component({
  selector: 'app-cart',
  imports: [RouterLink],
  templateUrl: './cart.html',
  host: { class: 'page-content-wrapper commerce-cart-page', style: 'display: block' },
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Cart {
  protected readonly cart = inject(CartService);
  protected readonly format = formatCents;

  protected setQuantity(id: string, event: Event): void {
    const input = event.target as HTMLInputElement;
    this.cart.setQuantity(id, input.valueAsNumber);
    input.value = String(this.cart.items().find((i) => i.id === id)?.quantity ?? 1);
  }
}
