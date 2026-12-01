import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';

@Component({
  selector: 'app-rating',
  template: `
    @if (rating(); as value) {
      <div class="product-rating"><i class="ti ti-star-filled" aria-hidden="true"></i>{{ value }} <span class="ms-1">({{ reviews() }} {{ reviewsLabel() }})</span></div>
    } @else {
      <div class="product-rating product-rating-stars">
        @if (stars() > 0) {
          <span class="visually-hidden">Note : {{ stars() }} sur 5</span>
        }
        @for (star of starList(); track $index) {
          <i class="ti ti-star-filled" aria-hidden="true"></i>
        }
      </div>
    }
  `,
  host: { style: 'display: contents' },
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Rating {
  /** Note moyenne : active l'affichage résumé au lieu des étoiles. */
  readonly rating = input<string | undefined>();
  readonly reviews = input<string | undefined>();
  readonly reviewsLabel = input('avis');
  readonly stars = input(0);

  protected readonly starList = computed(() => Array.from({ length: this.stars() }));
}
