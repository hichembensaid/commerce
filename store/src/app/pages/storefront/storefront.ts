import { ChangeDetectionStrategy, Component, effect, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { Meta, Title } from '@angular/platform-browser';
import { ActivatedRoute, Router } from '@angular/router';
import { map } from 'rxjs';
import { StorefrontRouteData } from '../../core/storefront-resolver';
import { Product } from '../product/product';
import { Status } from '../status/status';
import { CategoryCatalog } from './category-catalog';
import { ShopCatalog } from './shop-catalog';

@Component({
  selector: 'app-storefront',
  imports: [CategoryCatalog, ShopCatalog, Product, Status],
  template: `
    @if (state(); as state) {
      @if (state.status === 'success') {
        @if (state.content.kind === 'category') {
          <app-category-catalog [content]="state.content" />
        } @else if (state.content.kind === 'shop') {
          <app-shop-catalog [content]="state.content" />
        } @else {
          <app-product [entry]="state.content.product" />
        }
      } @else if (state.error.kind === 'not-found') {
        <app-status />
      } @else {
        <main class="page-content-wrapper container py-5">
          <h1 class="h4">Chargement impossible</h1>
          <p role="alert">{{ state.error.message }}</p>
          <button class="btn btn-primary" type="button" (click)="retry()">Réessayer</button>
        </main>
      }
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Storefront {
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly title = inject(Title);
  private readonly meta = inject(Meta);
  protected readonly state = toSignal(
    this.route.data.pipe(map((data) => data['storefront'] as StorefrontRouteData)),
  );

  constructor() {
    effect((onCleanup) => {
      const state = this.state();
      if (!state) return;
      const product = state.status === 'success' && state.content.kind === 'product' ? state.content.product : undefined;
      this.title.setTitle(`${product?.metaTitle || state.header.title} | L'Art du Meuble Office`);
      if (product?.metaDescription) this.meta.updateTag({ name: 'description', content: product.metaDescription });
      onCleanup(() => this.meta.removeTag('name="description"'));
    });
  }

  protected retry(): void {
    void this.router.navigateByUrl(this.router.url, { onSameUrlNavigation: 'reload' });
  }
}
