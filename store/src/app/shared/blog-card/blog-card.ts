import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { BlogLayout, BlogPost } from '../../core/models/blog';

@Component({
  selector: 'app-blog-card',
  imports: [RouterLink],
  templateUrl: './blog-card.html',
  host: { style: 'display: contents' },
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class BlogCard {
  readonly post = input.required<BlogPost>();
  readonly layout = input<BlogLayout>('grid');
  readonly link = input('/blog/article');

  protected readonly variant = computed(() => this.post()[this.layout()]);

  protected noop(event: Event): void {
    event.preventDefault();
  }
}
