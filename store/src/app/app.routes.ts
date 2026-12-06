import { Routes } from '@angular/router';
import { storefrontCanMatch, storefrontResolver } from './core/storefront-resolver';
import { CONTENT_PAGES } from './core/content-pages';

const crumbs = (...labels: { label: string; link?: string }[]) => [{ label: 'Accueil', link: '/' }, ...labels];
export const routes: Routes = [
  {
    path: '',
    title: 'L\'Art du Meuble Office | Meubles de Qualité en Tunisie',
    loadComponent: () => import('./pages/home/home').then((m) => m.Home),
  },
  {
    path: 'boutique',
    title: 'Boutique | L\'Art du Meuble Office',
    resolve: { storefront: storefrontResolver },
    runGuardsAndResolvers: 'always',
    loadComponent: () => import('./pages/storefront/storefront').then((m) => m.Storefront),
  },
  {
    path: 'produit',
    title: 'Détails du produit | L\'Art du Meuble Office',
    data: { header: { title: 'Détails du produit', back: '/boutique', crumbs: crumbs({ label: 'Boutique', link: '/boutique' }, { label: 'Flower Ceramic Pots' }) } },
    loadComponent: () => import('./pages/product/product').then((m) => m.Product),
  },
  {
    path: 'panier',
    title: 'Mon panier | L\'Art du Meuble Office',
    data: { header: { title: 'Mon panier', back: '/boutique', crumbs: crumbs({ label: 'Mon panier' }) } },
    loadComponent: () => import('./pages/cart/cart').then((m) => m.Cart),
  },
  {
    path: 'commande',
    title: 'Finaliser ma commande | L\'Art du Meuble Office',
    data: { header: { title: 'Finaliser ma commande', back: '/panier', crumbs: crumbs({ label: 'Panier', link: '/panier' }, { label: 'Finaliser ma commande' }) } },
    loadComponent: () => import('./pages/checkout/checkout').then((m) => m.Checkout),
  },
  {
    path: 'commande-confirmee',
    title: 'Commande enregistrée | L\'Art du Meuble Office',
    data: { header: { title: 'Commande enregistrée', back: '/', crumbs: crumbs({ label: 'Commande enregistrée' }) } },
    loadComponent: () => import('./pages/order-confirmation/order-confirmation').then((m) => m.OrderConfirmation),
  },
  {
    path: 'favoris',
    title: 'Mes favoris | L\'Art du Meuble Office',
    data: { header: { title: 'Mes favoris', back: '/', crumbs: crumbs({ label: 'Mes favoris' }) } },
    loadComponent: () => import('./pages/wishlist/wishlist').then((m) => m.Wishlist),
  },
  {
    path: 'blog',
    title: 'Blog | L\'Art du Meuble Office',
    data: { header: { title: 'Blog', back: '/', crumbs: crumbs({ label: 'Blog' }) } },
    loadComponent: () => import('./pages/blog/blog').then((m) => m.Blog),
  },
  {
    path: 'blog/article',
    title: 'Détails du blog | L\'Art du Meuble Office',
    data: { header: { title: 'Détails du blog', back: '/blog', crumbs: crumbs({ label: 'Blog', link: '/blog' }, { label: 'Bien choisir sa casquette pour l’été' }) } },
    loadComponent: () => import('./pages/blog-article/blog-article').then((m) => m.BlogArticle),
  },
  {
    path: 'contact',
    title: 'Contact L\'Art du Meuble Office - Radès',
    data: { header: { title: 'Contact', back: '/', crumbs: crumbs({ label: 'Contact' }) } },
    loadComponent: () => import('./pages/contact/contact').then((m) => m.Contact),
  },
  ...CONTENT_PAGES.map(({ slug, title: label }): Routes[number] => ({
    path: slug,
    title: `${label} | L'Art du Meuble Office`,
    data: { pageSlug: slug, header: { title: label, back: '/', crumbs: crumbs({ label }) } },
    loadComponent: () => import('./pages/content-page/content-page').then((m) => m.ContentPage),
  })),
  {
    path: 'promotions',
    title: 'Ventes flash | L\'Art du Meuble Office',
    data: { flash: true, header: { title: 'Ventes flash', back: '/', filter: true, crumbs: crumbs({ label: 'Ventes flash' }) } },
    loadComponent: () => import('./pages/catalog/catalog').then((m) => m.Catalog),
  },
  {
    path: 'recherche',
    title: 'Recherche | L\'Art du Meuble Office',
    data: { header: { title: 'Recherche', back: '/boutique', crumbs: crumbs({ label: 'Recherche' }) } },
    loadComponent: () => import('./pages/search/search').then((m) => m.Search),
  },
  {
    path: 'hors-ligne',
    title: 'Hors ligne | L\'Art du Meuble Office',
    data: { status: 'offline', header: { title: 'Hors ligne', back: '/', crumbs: crumbs({ label: 'Hors ligne' }) } },
    loadComponent: () => import('./pages/status/status').then((m) => m.Status),
  },
  {
    path: ':parent/:second/:third',
    canMatch: [storefrontCanMatch],
    resolve: { storefront: storefrontResolver },
    runGuardsAndResolvers: 'always',
    loadComponent: () => import('./pages/storefront/storefront').then((m) => m.Storefront),
  },
  {
    path: ':parent/:second',
    canMatch: [storefrontCanMatch],
    resolve: { storefront: storefrontResolver },
    runGuardsAndResolvers: 'always',
    loadComponent: () => import('./pages/storefront/storefront').then((m) => m.Storefront),
  },
  {
    path: ':parent',
    canMatch: [storefrontCanMatch],
    resolve: { storefront: storefrontResolver },
    runGuardsAndResolvers: 'always',
    loadComponent: () => import('./pages/storefront/storefront').then((m) => m.Storefront),
  },
  {
    path: '**',
    title: 'Page introuvable | L\'Art du Meuble Office',
    data: { status: 'not-found', header: { title: 'Page introuvable', back: '/', crumbs: crumbs({ label: 'Page introuvable' }) } },
    loadComponent: () => import('./pages/status/status').then((m) => m.Status),
  },
];
