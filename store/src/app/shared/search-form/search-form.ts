import { ChangeDetectionStrategy, Component, inject, input } from '@angular/core';
import { Router, RouterLink } from '@angular/router';

interface Suggestion {
  label: string;
  cat: string;
  sub: string;
}

@Component({
  selector: 'app-search-form',
  imports: [RouterLink],
  templateUrl: './search-form.html',
  host: { style: 'display: contents' },
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SearchForm {
  readonly showSuggestions = input(false);
  readonly value = input('');
  private readonly router = inject(Router);

  protected readonly suggestions: Suggestion[] = [
    { label: 'Canapés', cat: 'salon', sub: 'canapes' },
    { label: 'Chaises', cat: 'salle-a-manger', sub: 'chaises' },
    { label: 'Tables', cat: 'salle-a-manger', sub: 'tables' },
    { label: 'Lits', cat: 'chambre', sub: 'lits' },
    { label: 'Bureaux', cat: 'bureau', sub: 'bureaux' },
    { label: 'Luminaires', cat: 'decoration', sub: 'luminaires' },
  ];

  protected onSubmit(event: Event, term: string): void {
    event.preventDefault();
    const q = term.trim();
    void this.router.navigate(['/recherche'], { queryParams: q ? { q } : {} });
  }
}
