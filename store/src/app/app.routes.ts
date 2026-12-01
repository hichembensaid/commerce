import { Routes } from '@angular/router';

const crumbs = (...labels: { label: string; link?: string }[]) => [{ label: 'Accueil', link: '/' }, ...labels];
export const routes: Routes = [
  {
    path: '',
    title: 'L\'Art du Meuble | Meubles de Qualité en Tunisie',
    loadComponent: () => import('./pages/home/home').then((m) => m.Home),
  },
  {
    path: 'boutique',
    title: 'Boutique | L\'Art du Meuble',
    data: {
      header: {
        title: 'Boutique',
        back: '/',
        filter: true,
        crumbs: [{ label: 'Accueil', link: '/' }, { label: 'Boutique' }],
      },
    },
    loadComponent: () => import('./pages/catalog/catalog').then((m) => m.Catalog),
  },
  {
    path: 'produit',
    title: 'Détails du produit | L\'Art du Meuble',
    data: { header: { title: 'Détails du produit', back: '/boutique', crumbs: crumbs({ label: 'Boutique', link: '/boutique' }, { label: 'Flower Ceramic Pots' }) } },
    loadComponent: () => import('./pages/product/product').then((m) => m.Product),
  },
  {
    path: 'panier',
    title: 'Mon panier | L\'Art du Meuble',
    data: { header: { title: 'Mon panier', back: '/boutique', crumbs: crumbs({ label: 'Mon panier' }) } },
    loadComponent: () => import('./pages/cart/cart').then((m) => m.Cart),
  },
  {
    path: 'commande',
    title: 'Finaliser ma commande | L\'Art du Meuble',
    data: { header: { title: 'Finaliser ma commande', back: '/panier', crumbs: crumbs({ label: 'Panier', link: '/panier' }, { label: 'Finaliser ma commande' }) } },
    loadComponent: () => import('./pages/checkout/checkout').then((m) => m.Checkout),
  },
  {
    path: 'commande-confirmee',
    title: 'Commande enregistrée | L\'Art du Meuble',
    data: { header: { title: 'Commande enregistrée', back: '/', crumbs: crumbs({ label: 'Commande enregistrée' }) } },
    loadComponent: () => import('./pages/order-confirmation/order-confirmation').then((m) => m.OrderConfirmation),
  },
  {
    path: 'favoris',
    title: 'Mes favoris | L\'Art du Meuble',
    data: { header: { title: 'Mes favoris', back: '/', crumbs: crumbs({ label: 'Mes favoris' }) } },
    loadComponent: () => import('./pages/wishlist/wishlist').then((m) => m.Wishlist),
  },
  {
    path: 'blog',
    title: 'Blog | L\'Art du Meuble',
    data: { header: { title: 'Blog', back: '/', crumbs: crumbs({ label: 'Blog' }) } },
    loadComponent: () => import('./pages/blog/blog').then((m) => m.Blog),
  },
  {
    path: 'blog/article',
    title: 'Détails du blog | L\'Art du Meuble',
    data: { header: { title: 'Détails du blog', back: '/blog', crumbs: crumbs({ label: 'Blog', link: '/blog' }, { label: 'Bien choisir sa casquette pour l’été' }) } },
    loadComponent: () => import('./pages/blog-article/blog-article').then((m) => m.BlogArticle),
  },
  {
    path: 'contact',
    title: 'Contact L\'art du meuble - Radès',
    data: { header: { title: 'Contact', back: '/', crumbs: crumbs({ label: 'Contact' }) } },
    loadComponent: () => import('./pages/contact/contact').then((m) => m.Contact),
  },
  {
    path: 'a-propos',
    title: 'À propos | L\'art du meuble',
    data: { header: { title: 'À propos', back: '/', crumbs: crumbs({ label: 'À propos' }) } },
    loadComponent: () => import('./pages/about/about').then((m) => m.About),
  },
  ...([
    ['cgv', 'Conditions générales de vente'],
    ['livraison-retours', 'Livraison et retours'],
    ['garantie', 'Garantie'],
    ['mentions-legales', 'Mentions légales'],
    ['confidentialite', 'Politique de confidentialité'],
  ] as const).map(([path, label]): Routes[number] => ({
    path,
    title: `${label} | L'art du meuble`,
    data: { legal: path, header: { title: label, back: '/', crumbs: crumbs({ label }) } },
    loadComponent: () => import('./pages/legal/legal').then((m) => m.Legal),
  })),
  {
    path: 'aide',
    title: 'Aide et FAQ | L\'art du meuble',
    data: { header: { title: 'Aide et FAQ', back: '/', crumbs: crumbs({ label: 'Aide et FAQ' }) } },
    loadComponent: () => import('./pages/support/support').then((m) => m.Support),
  },
  {
    path: 'promotions',
    title: 'Ventes flash | L\'art du meuble',
    data: { flash: true, header: { title: 'Ventes flash', back: '/', filter: true, crumbs: crumbs({ label: 'Ventes flash' }) } },
    loadComponent: () => import('./pages/catalog/catalog').then((m) => m.Catalog),
  },
  {
    path: 'recherche',
    title: 'Recherche | L\'art du meuble',
    data: { header: { title: 'Recherche', back: '/boutique', crumbs: crumbs({ label: 'Recherche' }) } },
    loadComponent: () => import('./pages/search/search').then((m) => m.Search),
  },
  {
    path: 'hors-ligne',
    title: 'Hors ligne | L\'art du meuble',
    data: { status: 'offline', header: { title: 'Hors ligne', back: '/', crumbs: crumbs({ label: 'Hors ligne' }) } },
    loadComponent: () => import('./pages/status/status').then((m) => m.Status),
  },
  {
    path: '**',
    title: 'Page introuvable | L\'art du meuble',
    data: { status: 'not-found', header: { title: 'Page introuvable', back: '/', crumbs: crumbs({ label: 'Page introuvable' }) } },
    loadComponent: () => import('./pages/status/status').then((m) => m.Status),
  },
];
