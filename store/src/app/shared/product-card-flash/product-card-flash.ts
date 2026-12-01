import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Product } from '../../core/models/product';
import { Price } from '../price/price';

@Component({
  selector: 'app-product-card-flash',
  imports: [RouterLink, Price],
  templateUrl: './product-card-flash.html',
  host: { style: 'display: contents' },
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ProductCardFlash {
  readonly product = input.required<Product>();
}
