import { ChangeDetectionStrategy, Component, computed, effect, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { SiteSeoService } from '../../core/site-seo.service';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { catchError, map, of, shareReplay, startWith, Subject, switchMap } from 'rxjs';
import { ApiError, toApiError } from '../../core/api/api-error';
import { BlogApi, BlogEntry } from '../../core/data/blog.api';
import { StrapiBlocks } from '../../shared/strapi-blocks/strapi-blocks';
import { PageHeaderService } from '../../core/page-header.service';

type ArticleState =
  | { status: 'loading' }
  | { status: 'error'; error: ApiError }
  | { status: 'success'; article: BlogEntry };
type RelatedState =
  | { status: 'loading' }
  | { status: 'error'; error: ApiError }
  | { status: 'success'; posts: BlogEntry[] };

@Component({
  selector: 'app-blog-article',
  imports: [RouterLink, StrapiBlocks],
  templateUrl: './blog-article.html',
  host: { class: 'page-blog-details', style: 'display: block' },
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class BlogArticle {
  private readonly route = inject(ActivatedRoute);
  private readonly api = inject(BlogApi);
  private readonly seo = inject(SiteSeoService);
  private readonly pageHeader = inject(PageHeaderService);
  private readonly refresh = new Subject<void>();
  private readonly state$ = this.route.paramMap.pipe(
    switchMap((params) =>
      this.refresh.pipe(
        startWith(undefined),
        switchMap(() =>
          this.api.article(params.get('slug') ?? '').pipe(
            map((article): ArticleState => {
              if (article.categorySlug !== params.get('category')) {
                throw new ApiError('not-found', 404, 'Article introuvable dans cette catégorie.');
              }
              return { status: 'success', article };
            }),
            catchError((error: unknown) =>
              of<ArticleState>({ status: 'error', error: toApiError(error) }),
            ),
            startWith<ArticleState>({ status: 'loading' }),
          ),
        ),
      ),
    ),
    shareReplay({ bufferSize: 1, refCount: true }),
  );
  protected readonly state = toSignal(this.state$, {
    initialValue: { status: 'loading' } satisfies ArticleState,
  });
  protected readonly article = computed(() => {
    const state = this.state();
    return state.status === 'success' ? state.article : null;
  });
  protected readonly related = toSignal(
    this.state$.pipe(
      switchMap((state) => {
        if (state.status !== 'success') return of<RelatedState>({ status: 'loading' });
        const article = state.article;
        return this.api
          .articles({ categoryDocumentId: article.categoryDocumentId, pageSize: 4 })
          .pipe(
            map((page): RelatedState => ({
              status: 'success',
              posts: page.items.filter((p) => p.slug !== article.slug).slice(0, 3),
            })),
            catchError((error: unknown) =>
              of<RelatedState>({ status: 'error', error: toApiError(error) }),
            ),
            startWith<RelatedState>({ status: 'loading' }),
          );
      }),
    ),
    { initialValue: { status: 'loading' } satisfies RelatedState },
  );

  constructor() {
    effect(onCleanup => {
      const article = this.article();
      if (!article) return;
      const clearMetadata = this.seo.setPage({ title: article.title });
      const categoryLink = `/blog/${article.categorySlug}`;
      const clearHeader = this.pageHeader.set({
        title: article.title,
        back: categoryLink,
        crumbs: [
          { label: 'Accueil', link: '/' },
          { label: 'Blog', link: '/blog' },
          { label: article.category, link: categoryLink },
          { label: article.title },
        ],
      });
      onCleanup(() => { clearMetadata(); clearHeader(); });
    });
  }

  protected retry(): void {
    this.refresh.next();
  }

  protected noop(event: Event): void {
    event.preventDefault();
  }
}
