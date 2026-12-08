import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  selector: 'app-product-highlight',
  template: `<p class="product-highlight"><i class="ti ti-star" aria-hidden="true"></i><span>Un meuble pour sublimer votre intérieur</span></p>`,
  styles: `
    .product-highlight {
      display: flex;
      align-items: baseline;
      gap: 0.4rem;
      margin: 0.5rem 0;
      color: var(--lart-muted);
      font-size: 0.8125rem;
      line-height: 1.5;
    }
    .product-highlight i {
      flex: 0 0 auto;
      color: var(--color-warning);
    }
  `,
  host: { style: 'display: contents' },
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ProductHighlight {}
