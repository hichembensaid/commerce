import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { BLOG_ARTICLE, BLOG_POSTS } from '../../data/blog';

@Component({
  selector: 'app-blog-article',
  imports: [RouterLink],
  templateUrl: './blog-article.html',
  host: { class: 'page-blog-details', style: 'display: block' },
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class BlogArticle {
  protected readonly article = BLOG_ARTICLE;
  protected readonly related = BLOG_POSTS.slice(0, 3);

  protected noop(event: Event): void {
    event.preventDefault();
  }
}
