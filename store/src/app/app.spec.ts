import { provideRouter } from '@angular/router';
import { provideHttpClient } from '@angular/common/http';
import { of } from 'rxjs';
import { TestBed } from '@angular/core/testing';
import { App } from './app';
import { routes } from './app.routes';
import { ContentApi } from './core/data/content.api';
import { CONTENT_PAGES } from './core/content-pages';

describe('App', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [App],
      providers: [
        provideRouter(routes), provideHttpClient(),
        { provide: ContentApi, useValue: { pageSlugs: () => of(CONTENT_PAGES.map(page => page.slug)) } },
      ],
    }).compileComponents();
  });

  it('should create the app', () => {
    const fixture = TestBed.createComponent(App);
    expect(fixture.componentInstance).toBeTruthy();
  });

  it('should render the header and footer', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('.header-area')).toBeTruthy();
    expect(compiled.querySelector('.site-footer')).toBeTruthy();
    expect(compiled.querySelector('.desktop-brand')?.getAttribute('aria-label'))
      .toBe("L'Art du Meuble Office, accueil");
    expect(compiled.querySelector('.site-footer')?.textContent).toContain("L'Art du Meuble Office");
  });

  it('uses the new shop name in all static route titles', () => {
    const titles = routes.flatMap((route) => typeof route.title === 'string' ? [route.title] : []);
    expect(titles.length).toBeGreaterThan(0);
    for (const title of titles) expect(title).toContain("L'Art du Meuble Office");
  });
});
