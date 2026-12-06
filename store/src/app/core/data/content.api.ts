import { inject, Injectable } from '@angular/core';
import { map, Observable } from 'rxjs';
import { mapPage, mapSettings, SiteSettings, StaticPage } from '../api/strapi-mappers';
import { StrapiClient } from '../api/strapi-client';
import { StrapiPageEntry, StrapiSetting } from '../api/strapi.types';

@Injectable({ providedIn: 'root' })
export class ContentApi {
  private readonly client = inject(StrapiClient);

  page(slug: string): Observable<StaticPage> {
    return this.client.one<StrapiPageEntry>(`pages/${slug}`).pipe(map(mapPage));
  }

  pageSlugs(): Observable<string[]> {
    return this.client.one<string[]>('pages/navigation');
  }

  settings(): Observable<SiteSettings> {
    return this.client.one<StrapiSetting>('setting').pipe(map(mapSettings));
  }
}
