import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import type Swiper from 'swiper';
import type { SwiperOptions } from 'swiper/types';
import { CartService, formatCents } from '../../core/cart.service';
import { WishlistService } from '../../core/wishlist.service';
import { PRODUCTS } from '../../data/products';
import { ProductCardGrid } from '../../shared/product-card-grid/product-card-grid';
import { SwiperDirective } from '../../shared/swiper.directive';

// Fiche statique : sera alimentée par un service lorsque les données seront dynamiques.
const PRODUCT = {
  id: 'flower-ceramic-pots',
  name: 'Flower Ceramic Pots',
  price: 3800,
  cartImage: 'assets/img/product/11.png',
  gallery: ['assets/img/bg-img/6.jpg', 'assets/img/bg-img/10.jpg', 'assets/img/bg-img/11.jpg'],
  video: 'https://www.youtube.com/watch?v=lFGvqvPh5jI',
};

@Component({
  selector: 'app-product',
  imports: [RouterLink, ProductCardGrid, SwiperDirective],
  templateUrl: './product.html',
  host: { style: 'display: block' },
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Product {
  private readonly cart = inject(CartService);
  protected readonly wishlist = inject(WishlistService);

  protected readonly product = PRODUCT;
  protected readonly priceLabel = formatCents(PRODUCT.price);
  protected readonly quantity = signal(1);
  protected readonly status = signal('');
  protected readonly current = signal(1);
  protected readonly related = [
    PRODUCTS.beachCap,
    PRODUCTS.woodenSofa,
    PRODUCTS.roofLamp,
    { ...PRODUCTS.sneakerShoes, countdown: '2026/12/23 00:21:29' },
    PRODUCTS.woodenChair,
    PRODUCTS.poloShirts,
  ];

  private gallery?: Swiper;

  protected readonly galleryOptions: SwiperOptions = {
    slidesPerView: 1,
    spaceBetween: 0,
    autoplay:
      typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches
        ? false
        : { delay: 5000, disableOnInteraction: false, pauseOnMouseEnter: true },
    navigation: { nextEl: '.product-slide-next', prevEl: '.product-slide-prev' },
    on: { slideChange: (swiper) => this.current.set(swiper.activeIndex + 1) },
  };

  protected readonly relatedOptions: SwiperOptions = {
    slidesPerView: 2,
    spaceBetween: 8,
    loop: true,
    speed: 800,
    autoplay: { delay: 3000, disableOnInteraction: false },
    breakpoints: { 768: { slidesPerView: 3 }, 1200: { slidesPerView: 4 } },
  };

  protected onGalleryReady(swiper: Swiper): void {
    this.gallery = swiper;
  }

  protected goTo(index: number): void {
    this.gallery?.slideTo(index);
  }

  protected step(delta: number): void {
    this.setQuantity(this.quantity() + delta);
  }

  protected setQuantity(value: number): void {
    this.quantity.set(Math.max(1, Math.min(99, Math.floor(value) || 1)));
  }

  protected addToCart(event: Event): void {
    event.preventDefault();
    this.cart.add({ id: PRODUCT.id, name: PRODUCT.name, price: PRODUCT.price, image: PRODUCT.cartImage }, this.quantity());
    this.status.set(`${PRODUCT.name} ajouté au panier.`);
  }
}
