import { inject } from '@angular/core';
import { CanMatchFn, ResolveFn, Router } from '@angular/router';
import { catchError, map, of } from 'rxjs';
import { HeaderConfig } from '../layout/header/header';
import { ApiError, toApiError } from './api/api-error';
import { StorefrontApi, StorefrontContent } from './data/storefront.api';
import { categoryPath } from './storefront-paths';

export type StorefrontRouteData =
  | { status: 'success'; content: StorefrontContent; header: HeaderConfig }
  | { status: 'error'; error: ApiError; header: HeaderConfig };

export const storefrontCanMatch: CanMatchFn = (_route, segments) =>
  !inject(Router).config.some((route) => route.path
    && route.path !== '**'
    && !route.path.includes(':')
    && route.path.split('/')[0] === segments[0]?.path);

export function storefrontHeader(content: StorefrontContent): HeaderConfig {
  if (content.kind === 'shop') {
    return {
      title: 'Boutique', back: '/', filter: true,
      crumbs: [{ label: 'Accueil', link: '/' }, { label: 'Boutique', link: '' }],
    };
  }
  const { parent, category } = content;
  const isChild = parent.documentId !== category.documentId;
  const categoryUrl = categoryPath(parent.slug, isChild ? category.slug : undefined);
  const crumbs = [
    { label: 'Accueil', link: '/' },
    { label: 'Boutique', link: '/boutique' },
    { label: parent.name, link: categoryPath(parent.slug) },
  ];
  if (isChild) crumbs.push({ label: category.name, link: categoryUrl });
  if (content.kind === 'product') crumbs.push({ label: content.product.title, link: '' });
  else crumbs[crumbs.length - 1].link = '';
  return {
    title: content.kind === 'product' ? content.product.title : category.name,
    back: content.kind === 'product' ? categoryUrl : isChild ? categoryPath(parent.slug) : '/boutique',
    filter: content.kind === 'category',
    crumbs,
  };
}

export const storefrontResolver: ResolveFn<StorefrontRouteData> = (route) => {
  const api = inject(StorefrontApi);
  const promotions = route.routeConfig?.path === 'promotions';
  const source = promotions
    ? api.shop({ ...route.queryParams, promotions: 'true' })
    : route.routeConfig?.path === 'boutique'
    ? api.shop(route.queryParams)
    : api.resolve(route.url.slice(1).map((segment) => segment.path), route.queryParams);
  return source.pipe(
    map((content): StorefrontRouteData => ({
      status: 'success', content,
      header: promotions ? {
        title: 'Ventes flash', back: '/', filter: true,
        crumbs: [{ label: 'Accueil', link: '/' }, { label: 'Ventes flash', link: '' }],
      } : storefrontHeader(content),
    })),
    catchError((error: unknown) => of<StorefrontRouteData>({
      status: 'error',
      error: toApiError(error),
      header: {
        title: toApiError(error).kind === 'not-found' ? 'Page introuvable' : 'Chargement impossible',
        back: '/',
        crumbs: [{ label: 'Accueil', link: '/' }],
      },
    })),
  );
};
