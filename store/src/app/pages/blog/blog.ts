import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { BlogLayout } from '../../core/models/blog';
import { BLOG_CATEGORIES, BLOG_POSTS } from '../../data/blog';
import { BlogCard } from '../../shared/blog-card/blog-card';

@Component({
  selector: 'app-blog',
  imports: [BlogCard],
  templateUrl: './blog.html',
  // Les styles du thème ciblent .page-blog-grid comme ancêtre (ancienne classe du <body>).
  host: { class: 'page-blog-grid', style: 'display: block' },
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Blog {
  protected readonly posts = BLOG_POSTS;
  protected readonly categories = BLOG_CATEGORIES;
  protected readonly layout = signal<BlogLayout>('grid');

  protected setLayout(event: Event, layout: BlogLayout): void {
    event.preventDefault();
    this.layout.set(layout);
  }
}
