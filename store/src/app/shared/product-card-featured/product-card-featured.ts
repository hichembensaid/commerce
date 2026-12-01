import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Product } from '../../core/models/product';
import { Price } from '../price/price';

@Component({
  selector: 'app-product-card-featured',
  imports: [RouterLink, Price],
  templateUrl: './product-card-featured.html',
  host: { style: 'display: contents' },
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ProductCardFeatured {
  readonly product = input.required<Product>();
}
