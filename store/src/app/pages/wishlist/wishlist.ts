import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CartService } from '../../core/cart.service';
import { PRODUCTS } from '../../data/products';
import { WishlistService } from '../../core/wishlist.service';
import { priceValue } from '../../core/catalog-query';
import { ProductCardList } from '../../shared/product-card-list/product-card-list';

@Component({
  selector: 'app-wishlist',
  imports: [RouterLink, ProductCardList],
  templateUrl: './wishlist.html',
  host: { class: 'page-content-wrapper', style: 'display: block' },
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Wishlist {
  private readonly cart = inject(CartService);
  private readonly wishlist = inject(WishlistService);

  protected readonly products = computed(() =>
    Object.values(PRODUCTS).filter((product) => this.wishlist.ids().includes(product.id)),
  );

  protected addAllToCart(): void {
    for (const { id, title, image, price } of this.products()) {
      this.cart.add({ id, name: title, image, price: Math.round(priceValue(price) * 100) });
    }
  }
}
