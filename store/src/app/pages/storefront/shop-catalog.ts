import { ChangeDetectionStrategy, Component, computed, DestroyRef, effect, inject, input, untracked } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { CatalogQuery, parseQuery, SortKey, toParams } from '../../core/catalog-query';
import { ShopContent } from '../../core/data/storefront.api';
import { FilterPanel } from '../../core/filter-panel';
import { Category } from '../../core/models/category';
import { categoryPath } from '../../core/storefront-paths';
import { Pagination } from '../../shared/pagination/pagination';
import { ProductCardGrid } from '../../shared/product-card-grid/product-card-grid';
import { CatalogFilters, FiltersChange } from '../catalog/catalog-filters/catalog-filters';

@Component({
  selector: 'app-shop-catalog',
  imports: [RouterLink, CatalogFilters, Pagination, ProductCardGrid],
  templateUrl: './shop-catalog.html',
  host: { style: 'display: block', '(document:keydown.escape)': 'filterPanel.open.set(false)' },
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ShopCatalog {
  readonly content = input.required<ShopContent>();
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly params = toSignal(this.route.queryParams, { initialValue: {} });
  protected readonly filterPanel = inject(FilterPanel);
  protected readonly categories = computed<Category[]>(() => this.content().categories.map((parent) => ({
    slug: parent.slug, label: parent.name, description: parent.description ?? '',
    icon: parent.icon || 'ti-layout-grid',
    subs: this.content().subcategories.filter((child) => child.parent?.documentId === parent.documentId)
      .map((child) => ({ slug: child.slug, label: child.name, description: child.description ?? '' })),
  })));
  protected readonly query = computed(() => parseQuery(this.params(), this.categories()));
  protected readonly filtered = computed(() => {
    const { cat, sub, min, max, rating, q } = this.query();
    return Boolean(cat || sub.length || min !== null || max !== null || rating || q);
  });
  protected readonly sorts: { value: SortKey; label: string }[] = [
    { value: '', label: 'Plus récents' },
    { value: 'price-asc', label: 'Prix croissant' },
    { value: 'price-desc', label: 'Prix décroissant' },
    { value: 'rating', label: 'Meilleures notes' },
  ];
  protected readonly categoryPath = categoryPath;
  protected readonly from = computed(() => (this.content().pagination.page - 1) * this.content().pagination.pageSize + 1);
  protected readonly to = computed(() => this.from() + this.content().products.length - 1);

  constructor() {
    effect(() => {
      this.params();
      this.content();
      untracked(() => this.filterPanel.open.set(false));
    });
    inject(DestroyRef).onDestroy(() => this.filterPanel.open.set(false));
  }

  protected applyFilters(change: FiltersChange): void {
    void this.router.navigate(['/boutique'], {
      queryParams: toParams({ ...change, q: this.query().q, sort: this.query().sort }),
    });
    this.filterPanel.open.set(false);
  }

  protected changeSort(sort: string): void {
    void this.router.navigate(['/boutique'], {
      queryParams: { ...toParams({ ...this.query(), page: 1 }), sort: sort || null },
    });
  }

  protected search(event: Event, q: string): void {
    event.preventDefault();
    void this.router.navigate(['/boutique'], {
      queryParams: toParams({ ...this.query(), q: q.trim(), page: 1 }),
    });
  }
}
