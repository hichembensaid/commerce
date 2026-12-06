import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { SiteSettingsService } from '../../core/data/site-settings.service';

/** Page d'état (404, hors ligne), pilotée par `data.status` dans la route. */
@Component({
  selector: 'app-status',
  imports: [RouterLink],
  templateUrl: './status.html',
  host: { class: 'page-information page-contact page-content-wide', style: 'display: block' },
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Status {
  protected readonly site = inject(SiteSettingsService);
  protected readonly offline = inject(ActivatedRoute).snapshot.data['status'] === 'offline';

  protected reload(): void {
    window.location.reload();
  }
}
