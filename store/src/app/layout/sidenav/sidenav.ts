import { ChangeDetectionStrategy, Component, inject, model, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CATEGORIES } from '../../data/categories';
import { ThemeService } from '../../core/theme.service';

@Component({
  selector: 'app-sidenav',
  imports: [RouterLink],
  templateUrl: './sidenav.html',
  host: { style: 'display: contents', '(document:keydown.escape)': 'close()' },
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Sidenav {
  readonly open = model(false);

  protected readonly theme = inject(ThemeService);
  protected readonly categories = CATEGORIES;
  protected readonly expanded = signal<string | null>(null);

  protected close(): void {
    this.open.set(false);
  }

  protected toggleCategory(slug: string): void {
    this.expanded.update((current) => (current === slug ? null : slug));
  }

  protected onThemeChange(event: Event): void {
    this.theme.setDark((event.target as HTMLInputElement).checked);
  }
}
