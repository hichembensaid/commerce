import { ChangeDetectionStrategy, Component, computed, effect, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { Title } from '@angular/platform-browser';
import { filterProducts, PER_PAGE, parseQuery } from '../../core/catalog-query';
import { CATEGORIES } from '../../data/categories';
import { CATALOG_PRODUCTS } from '../../data/products';
import { Pagination } from '../../shared/pagination/pagination';
import { ProductCardGrid } from '../../shared/product-card-grid/product-card-grid';
import { SearchForm } from '../../shared/search-form/search-form';

@Component({
  selector: 'app-search',
  imports: [RouterLink, SearchForm, Pagination, ProductCardGrid],
  templateUrl: './search.html',
  host: { class: 'page-information page-content-wide page-search', style: 'display: block' },
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Search {
  private readonly title = inject(Title);
  private readonly params = toSignal(inject(ActivatedRoute).queryParams, { initialValue: {} });

  protected readonly query = computed(() => parseQuery(this.params(), CATEGORIES));
  protected readonly term = computed(() => this.query().q);
  private readonly results = computed(() => (this.term() ? filterProducts(CATALOG_PRODUCTS, this.query()) : []));
  protected readonly total = computed(() => this.results().length);
  protected readonly lastPage = computed(() => Math.max(1, Math.ceil(this.total() / PER_PAGE)));
  protected readonly page = computed(() => Math.min(this.query().page, this.lastPage()));
  protected readonly items = computed(() => this.results().slice((this.page() - 1) * PER_PAGE, this.page() * PER_PAGE));

  constructor() {
    effect(() => {
      this.title.setTitle(this.term() ? `Recherche : ${this.term()} | L'Art du Meuble Office` : "Recherche | L'Art du Meuble Office");
    });
  }
}
