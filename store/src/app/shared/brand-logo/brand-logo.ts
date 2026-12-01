import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  selector: 'app-brand-logo',
  template: `<img class="brand-logo" src="assets/img/core-img/logo_small.png" alt="" width="81" height="36">`,
  host: { style: 'display: contents' },
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class BrandLogo {}
