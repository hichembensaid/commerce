import { ChangeDetectionStrategy, Component, computed, effect, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { SiteSeoService } from '../../core/site-seo.service';
import { catchError, combineLatest, map, of, startWith, Subject, switchMap } from 'rxjs';
import { ApiError, toApiError } from '../../core/api/api-error';
import { parseQuery } from '../../core/catalog-query';
import { ShopContent, StorefrontApi } from '../../core/data/storefront.api';
import { Pagination } from '../../shared/pagination/pagination';
import { ProductCardGrid } from '../../shared/product-card-grid/product-card-grid';
import { SearchForm } from '../../shared/search-form/search-form';

type SearchState =
  | { status: 'idle' }
  | { status: 'loading' }
  | { status: 'error'; error: ApiError }
  | { status: 'success'; content: ShopContent };

@Component({
  selector: 'app-search',
  imports: [RouterLink, SearchForm, Pagination, ProductCardGrid],
  templateUrl: './search.html',
  host: { class: 'page-information page-content-wide page-search', style: 'display: block' },
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Search {
  private readonly seo = inject(SiteSeoService);
  private readonly route = inject(ActivatedRoute);
  private readonly api = inject(StorefrontApi);
  private readonly refresh = new Subject<void>();
  private readonly params = toSignal(this.route.queryParams, { initialValue: {} });

  protected readonly query = computed(() => parseQuery(this.params(), []));
  protected readonly term = computed(() => this.query().q);
  protected readonly state = toSignal(
    combineLatest([this.route.queryParams, this.refresh.pipe(startWith(undefined))]).pipe(
      switchMap(([params]) => {
        const { q, page } = parseQuery(params, []);
        if (!q) return of<SearchState>({ status: 'idle' });
        return this.api.shop({ q, page: String(page) }).pipe(
          switchMap(content => {
            const lastPage = Math.max(1, content.pagination.pageCount);
            return page > lastPage && content.pagination.total > 0
              ? this.api.shop({ q, page: String(lastPage) })
              : of(content);
          }),
          map((content): SearchState => ({ status: 'success', content })),
          catchError((error: unknown) => of<SearchState>({ status: 'error', error: toApiError(error) })),
          startWith<SearchState>({ status: 'loading' }),
        );
      }),
    ),
    { initialValue: { status: 'idle' } satisfies SearchState },
  );

  constructor() {
    effect(onCleanup => {
      onCleanup(this.seo.setPage({ title: this.term() ? `Recherche : ${this.term()}` : 'Recherche' }));
    });
  }

  protected retry(): void {
    this.refresh.next();
  }
}
