import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { ActivatedRoute, Params, provideRouter, Router } from '@angular/router';
import { Title } from '@angular/platform-browser';
import { BehaviorSubject } from 'rxjs';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { API_CONFIG } from '../../core/api/api-config';
import { Search } from './search';

describe('Strapi product search', () => {
  let http: HttpTestingController;
  const params = new BehaviorSubject<Params>({});
  const parent = { id: 1, documentId: 'bureaux', slug: 'bureaux', name: 'Bureaux' };
  const child = { id: 2, documentId: 'direction', slug: 'direction', name: 'Direction', parent };
  const product = {
    id: 3, documentId: 'amina', slug: 'bureau-amina', title: 'BUREAU AMINA AVEC RETOUR',
    image: '/uploads/amina.jpg', priceCents: 150000, stockStatus: 'in_stock', stockQuantity: 2,
    categories: [child],
  };
  const response = (page = 1, total = 1, products = [product]) => ({
    data: {
      kind: 'shop', categories: [parent], subcategories: [child], products,
      pagination: { page, pageSize: 12, pageCount: Math.ceil(total / 12), total },
    },
  });
  const request = () => http.expectOne(req => req.url === '/api/storefront/catalog');

  beforeEach(() => {
    params.next({ q: ' AMINA ' });
    TestBed.configureTestingModule({
      providers: [
        provideHttpClient(), provideHttpClientTesting(), provideRouter([]),
        { provide: ActivatedRoute, useValue: { queryParams: params } },
        { provide: API_CONFIG, useValue: { apiUrl: '/api', mediaUrl: 'https://cms.example.com' } },
      ],
    });
    http = TestBed.inject(HttpTestingController);
  });
  afterEach(() => http.verify());

  it('searches the real public catalogue and renders CMS prices, media and hierarchical product links', async () => {
    const fixture = TestBed.createComponent(Search);
    fixture.detectChanges();
    expect(fixture.nativeElement.textContent).toContain('Recherche en cours');
    const pending = request();
    expect(pending.request.params.get('search')).toBe('AMINA');
    expect(pending.request.params.get('page')).toBe('1');
    expect(pending.request.withCredentials).toBe(false);
    expect(pending.request.headers.has('Authorization')).toBe(false);
    pending.flush(response());
    await fixture.whenStable();
    const element: HTMLElement = fixture.nativeElement;
    expect(element.querySelector('h1')?.textContent).toContain('1 résultat');
    expect(element.querySelector('.product-title')?.textContent).toBe(product.title);
    expect(element.querySelector('.product-title')?.getAttribute('href')).toBe('/boutique/bureaux/direction/bureau-amina');
    expect(element.querySelector('.product-thumbnail img')?.getAttribute('src')).toBe('https://cms.example.com/uploads/amina.jpg');
    expect(element.querySelector('.sale-price')?.textContent?.replace(/\s/g, '')).toContain('1500');
    expect(TestBed.inject(Title).getTitle()).toContain('Recherche : AMINA');
  });

  it('does not fetch the full catalogue for an empty term and preserves the search form', async () => {
    params.next({ q: '   ' });
    const fixture = TestBed.createComponent(Search);
    await fixture.whenStable();
    http.expectNone(req => req.url === '/api/storefront/catalog');
    expect(fixture.nativeElement.textContent).toContain('Saisissez un mot');
    expect(fixture.nativeElement.querySelector('form[role="search"]')).not.toBeNull();
  });

  it('uses server pagination without slicing an already paginated result', async () => {
    params.next({ q: 'AMINA', page: '2' });
    const fixture = TestBed.createComponent(Search);
    const pending = request();
    expect(pending.request.params.get('page')).toBe('2');
    expect(pending.request.params.get('search')).toBe('AMINA');
    pending.flush(response(2, 14));
    await fixture.whenStable();
    expect(fixture.nativeElement.querySelector('h1')?.textContent).toContain('14 résultats');
    expect(fixture.nativeElement.querySelectorAll('app-product-card-grid')).toHaveLength(1);
    expect(fixture.nativeElement.querySelector('[aria-current="page"]')?.textContent).toBe('2');
  });

  it('shows a genuine empty result without demo products', async () => {
    const fixture = TestBed.createComponent(Search);
    request().flush(response(1, 0, []));
    await fixture.whenStable();
    expect(fixture.nativeElement.textContent).toContain('Aucun résultat');
    expect(fixture.nativeElement.querySelector('app-product-card-grid')).toBeNull();
  });

  it('surfaces API errors separately from no results and retries the current search', async () => {
    const fixture = TestBed.createComponent(Search);
    request().flush({}, { status: 500, statusText: 'Server Error' });
    request().flush({}, { status: 500, statusText: 'Server Error' });
    await fixture.whenStable();
    expect(fixture.nativeElement.textContent).toContain('Recherche impossible');
    expect(fixture.nativeElement.textContent).not.toContain('Aucun résultat');
    fixture.nativeElement.querySelector('[role="alert"] button').click();
    const retry = request();
    expect(retry.request.params.get('search')).toBe('AMINA');
    retry.flush(response());
    await fixture.whenStable();
    expect(fixture.nativeElement.querySelector('.product-title')?.textContent).toBe(product.title);
  });

  it('cancels obsolete requests when the search term changes', async () => {
    const fixture = TestBed.createComponent(Search);
    const obsolete = request();
    params.next({ q: 'TABLE' });
    expect(obsolete.cancelled).toBe(true);
    const latest = request();
    expect(latest.request.params.get('search')).toBe('TABLE');
    latest.flush(response(1, 1, [{ ...product, title: 'TABLE DE REUNION' }]));
    await fixture.whenStable();
    expect(fixture.nativeElement.querySelector('.product-title')?.textContent).toBe('TABLE DE REUNION');
    expect(fixture.nativeElement.querySelector('h1')?.textContent).toContain('TABLE');
  });

  it('fetches the last available page when a bookmarked page exceeds the result count', async () => {
    params.next({ q: 'AMINA', page: '99' });
    const fixture = TestBed.createComponent(Search);
    request().flush(response(99, 14, []));
    const last = request();
    expect(last.request.params.get('page')).toBe('2');
    last.flush(response(2, 14));
    await fixture.whenStable();
    expect(fixture.nativeElement.querySelector('.product-title')?.textContent).toBe(product.title);
    expect(fixture.nativeElement.querySelector('[aria-current="page"]')?.textContent).toBe('2');
  });

  it('submits a new term without retaining the previous result page', async () => {
    params.next({ q: 'AMINA', page: '2' });
    const fixture = TestBed.createComponent(Search);
    request().flush(response(2, 14));
    await fixture.whenStable();
    const navigate = vi.spyOn(TestBed.inject(Router), 'navigate').mockResolvedValue(true);
    const form: HTMLFormElement = fixture.nativeElement.querySelector('form[role="search"]');
    form.querySelector<HTMLInputElement>('input')!.value = '  TABLE  ';
    form.dispatchEvent(new Event('submit', { bubbles: true, cancelable: true }));
    expect(navigate).toHaveBeenCalledWith(['/recherche'], { queryParams: { q: 'TABLE' } });
    navigate.mockRestore();
  });
});
