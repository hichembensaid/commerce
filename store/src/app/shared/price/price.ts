import { ChangeDetectionStrategy, Component, input } from '@angular/core';

@Component({
  selector: 'app-price',
  template: `<p class="sale-price">{{ price() }}<span [class]="originalClass() || null">{{ originalPrice() }}</span></p>`,
  host: { style: 'display: contents' },
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Price {
  readonly price = input.required<string>();
  readonly originalPrice = input.required<string>();
  readonly originalClass = input('');
}
