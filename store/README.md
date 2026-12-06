# Store

## Categories du menu lateral

Le menu charge les categories a sa premiere ouverture via `CategoriesService`
(`core/data/categories.service.ts`). Le service partage son etat (chargement,
erreur, donnees) entre consommateurs, conserve les donnees cinq minutes et expose
`reload()` pour les rafraichir. Il utilise `CatalogApi` et le client HTTP Strapi
communs. Aucun repli sur les categories de demonstration n'est effectue.

`GET /api/storefront/categories` est une lecture publique dediee : seuls les
champs de navigation des categories publiees et actives sont exposes. Les
sous-categories dont le parent n'est pas une racine visible sont exclues.
Les parametres du client ne peuvent pas modifier cette projection ni sa visibilite.
La reponse contient la liste complete, sans pagination cote navigateur.

Ce point d'acces n'utilise ni le JWT admin ni un token partage dans le bundle.
Le role Strapi "Commerce Front" n'est pas attribue automatiquement aux visiteurs
anonymes et ne controle pas cette route publique. Les routes d'administration et
leurs permissions restent inchangees. Cette separation ne constitue pas un
durcissement global des autres routes de l'application.

En developpement, le proxy Angular relaie `/api` vers Strapi. En production,
servir le store et le proxy API en HTTPS, avec limitation de debit cote serveur.
CORS ne remplace pas l'authentification et n'empeche pas la consultation d'un
catalogue public par un autre client HTTP.

## Routes categories et produits

Le menu ouvre les routes Strapi suivantes :

- `/:parent` : sous-categories actives et produits de la racine et de ses enfants.
- `/:parent/:child` : produits de cette sous-categorie.
- `/:parent/:product` : fiche d'un produit de la racine ou de ses enfants.
- `/:parent/:child/:product` : fiche d'un produit appartenant a cet enfant.

Sur deux segments, une sous-categorie existante est prioritaire sur un produit
de meme slug. Les routes fixes (`contact`, `blog`, etc.) et leurs prefixes restent
reserves. Un chemin incoherent, masque ou non publie affiche une page introuvable.

`StorefrontApi` et le resolver commun interrogent les trois routes publiques
`GET /api/storefront/catalog/:parent[/:second[/:third]]`. Le serveur verifie
l'appartenance, filtre les contenus visibles, applique les prix effectifs et ne
renvoie que les champs publics. Les requetes `page`, `pageSize` (maximum 100),
`search`, `min`, `max`, `rating`, `sort` et `sub` (slugs enfants separes par des
virgules sur une racine) sont validees. Totaux et pagination concernent le resultat
filtre ; aucun filtre n'est applique uniquement a la page courante du navigateur.

Les cartes de ces pages generent des liens hierarchiques ; les produits associes,
les titres et les fils d'Ariane utilisent egalement les donnees reelles.
Le panier accepte les images Strapi et conserve les montants numeriques.
Les erreurs API restent distinctes des 404 et disposent d'une nouvelle tentative.

## Boutique dynamique

`/boutique` utilise aussi `StorefrontApi` et le resolver commun, via
`GET /api/storefront/catalog`, sans identifiant ni token admin.
Le bloc « Explorer les categories » affiche uniquement les racines actives et
publiees, dans l'ordre Strapi, avec leurs liens hierarchiques. Les produits
actifs et publies doivent appartenir a une categorie visible (et a un parent
visible pour les enfants). Un produit multicategorie n'apparait qu'une fois.
Les produits sont tries par date de creation decroissante, puis par documentId
et id pour stabiliser la pagination. Les remises et projections publiques sont
partagees avec les routes categorie/produit ; les champs internes ne sont pas
exposes.

La pagination est serveur (`page`, `pageSize`, maximum 100 ; 12 par defaut).
Le panneau de filtres utilise les vraies racines et sous-categories renvoyees par
ce meme endpoint (`categories` et `subcategories`). Il reste visible sur desktop
et s'ouvre par le bouton de l'en-tete sur mobile. Les changements s'appliquent
directement sur desktop ; « Voir les produits » les valide sur mobile.
Les parametres d'URL `cat` (slug racine), `sub` (un ou plusieurs enfants),
`min`, `max` (DT), `rating` (0/4/5), `q` et `sort` sont transmis au serveur
(`q` devient `search`, les enfants sont separes par des virgules pour l'API).
Sans `cat`, un `sub` permet de retrouver sa racine ; les enfants selectionnes
doivent tous appartenir a la meme racine visible. Une categorie inconnue,
masquee ou une combinaison incoherente est rejetee avec HTTP 400.
Prix, note et recherche se combinent avec la categorie avant le calcul des
totaux et la pagination. Les prix filtres et tries sont les prix effectifs en
centimes, remises expirees exclues. Les tris sont : plus recents (par defaut),
prix croissant, prix decroissant et meilleures notes. Un produit sans note ne
satisfait pas le filtre 4/5 ; un prix nul est exclu des plages de prix et place
en fin des tris par prix.
La pagination conserve les filtres ; leur modification, la recherche ou le tri
ramene a la premiere page. L'URL restaure la selection apres rafraichissement.
Les filtres des routes de categorie et de la page promotions restent disponibles.

Les pages historiques `/promotions`, `/recherche`, l'accueil et
leurs donnees de demonstration restent inchangees pour ce lot. Leurs anciennes
cartes sans URL Strapi conservent le lien `/produit`. Le checkout reste local :
ces nouvelles routes ne transmettent pas de commande.

En production, le serveur qui sert Angular doit renvoyer `index.html` pour les
routes du store (par exemple `try_files $uri $uri/ /index.html` avec Nginx),
sans intercepter `/api` ni `/uploads`, pour autoriser les liens directs et
le rafraichissement des URL imbriquees. La configuration Nginx actuelle a la
racine du depot sert encore l'admin et doit etre adaptee au deploiement retenu.

## Pages de contenu Strapi

Les routes `/a-propos`, `/aide`, `/confidentialite`, `/mentions-legales`,
`/garantie`, `/livraison-retours` et `/cgv` chargent leur contenu depuis
`GET /api/pages/:slug` via `ContentApi`. Chaque navigation ou nouvelle tentative
relit l'API, sans repli sur les anciens textes statiques. Une page inactive ou
absente affiche une page introuvable ; les autres erreurs proposent de reessayer.

Le composant commun affiche les blocs Strapi (titres, mise en forme, liens,
listes, citations, code et images) sans injecter de HTML brut. Les liens internes
utilisent le routeur Angular. Dans `/aide`, les titres de niveau 3 deviennent des
questions repliables, suivies de leur reponse jusqu'au prochain titre de niveau
1, 2 ou 3. Les titres de niveau 2 separent les groupes de questions.
`metaTitle` et `metaDescription` sont repris lorsqu'ils sont renseignes.
Les modifications enregistrees depuis Strapi ou l'admin sont visibles a la
prochaine navigation vers la page ou apres actualisation du navigateur.

Les liens vers ces pages sont filtres avec `GET /api/pages/navigation`, qui
renvoie uniquement les slugs actifs, sans charger leurs contenus. Le menu,
le pied de page, les fiches produit, le paiement et les liens editoriaux
partagent cet etat. Une page masquee n'a plus de lien ; les libelles dans un
texte restent lisibles, y compris dans les descriptions HTML des produits et
categories (toujours assainies par Angular). La liste est relue apres navigation
et lorsque la fenetre reprend le focus (notamment au retour de l'admin).
Avant le premier chargement ou
en cas d'erreur, les liens CMS restent masques ; le pied de page propose de
reessayer. Les autres liens et la validation des CGV ne changent pas.

This project was generated using [Angular CLI](https://github.com/angular/angular-cli) version 21.2.31.

## Development server

To start a local development server, run:

```bash
ng serve
```

Once the server is running, open your browser and navigate to `http://localhost:4200/`. The application will automatically reload whenever you modify any of the source files.

## Code scaffolding

Angular CLI includes powerful code scaffolding tools. To generate a new component, run:

```bash
ng generate component component-name
```

For a complete list of available schematics (such as `components`, `directives`, or `pipes`), run:

```bash
ng generate --help
```

## Building

To build the project run:

```bash
ng build
```

This will compile your project and store the build artifacts in the `dist/` directory. By default, the production build optimizes your application for performance and speed.

## Running unit tests

To execute unit tests with the [Vitest](https://vitest.dev/) test runner, use the following command:

```bash
ng test
```

## Running end-to-end tests

For end-to-end (e2e) testing, run:

```bash
ng e2e
```

Angular CLI does not come with an end-to-end testing framework by default. You can choose one that suits your needs.

## Additional Resources

For more information on using the Angular CLI, including detailed command references, visit the [Angular CLI Overview and Command Reference](https://angular.dev/tools/cli) page.
