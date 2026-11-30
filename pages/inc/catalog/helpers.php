<?php
/**
 * Catalogue côté serveur : lecture des filtres dans l'URL, filtrage, tri et pagination.
 * Les produits viennent de data/products.php ; la même interface pourra être alimentée par Strapi.
 */

const CATALOG_PER_PAGE = 12;
const CATALOG_SORTS = ['price-asc', 'price-desc', 'rating'];

function catalog_price_cents(array $product): int
{
    return (int)round((float)preg_replace('/[^0-9.]/', '', $product['price']) * 100);
}

/** Produits « réels » : on écarte les variantes d'affichage (-index, -wishlist-grid). */
function catalog_unique_products(array $products): array
{
    return array_filter($products, fn ($key) => !preg_match('/-(index|wishlist-grid)$/', $key), ARRAY_FILTER_USE_KEY);
}

function catalog_params(array $query): array
{
    $categories = require __DIR__ . '/../../data/categories.php';

    $subs = array_values(array_filter((array)($query['sub'] ?? []), 'is_string'));
    $category = is_string($query['cat'] ?? null) ? $query['cat'] : '';
    if (!isset($categories[$category])) {
        $category = '';
        // Une sous-catégorie seule permet de retrouver sa catégorie.
        foreach ($categories as $slug => $data) {
            if ($subs && isset($data['subs'][$subs[0]])) {
                $category = $slug;
                break;
            }
        }
    }
    $subs = $category === '' ? [] : array_values(array_intersect($subs, array_keys($categories[$category]['subs'])));

    $number = static function ($value): ?float {
        return is_string($value) && is_numeric($value) && (float)$value >= 0 ? (float)$value : null;
    };
    $rating = (int)($query['rating'] ?? 0);
    $sort = is_string($query['sort'] ?? null) ? $query['sort'] : '';

    return [
        'cat' => $category,
        'sub' => $subs,
        'min' => $number($query['min'] ?? null),
        'max' => $number($query['max'] ?? null),
        'rating' => in_array($rating, [4, 5], true) ? $rating : 0,
        'q' => mb_substr(trim(is_string($query['q'] ?? null) ? $query['q'] : ''), 0, 100),
        'sort' => in_array($sort, CATALOG_SORTS, true) ? $sort : '',
        'page' => max(1, (int)($query['page'] ?? 1)),
    ];
}

function catalog_active_filters(array $params): int
{
    return ($params['cat'] !== '' ? 1 : 0) + count($params['sub'])
        + ($params['min'] !== null || $params['max'] !== null ? 1 : 0)
        + ($params['rating'] > 0 ? 1 : 0);
}

/**
 * Filtre, trie et découpe $products selon l'URL.
 * Retourne items (clés conservées), total, page, pages, perPage, from, to, params.
 */
function catalog_page(array $products, int $perPage = CATALOG_PER_PAGE, ?array $query = null): array
{
    $params = catalog_params($query ?? $_GET);

    $filtered = array_filter($products, function (array $product) use ($params): bool {
        $price = catalog_price_cents($product);
        return ($params['q'] === '' || mb_stripos($product['title'], $params['q']) !== false)
            && ($params['cat'] === '' || ($product['category'] ?? '') === $params['cat'])
            && (!$params['sub'] || in_array($product['subcategory'] ?? '', $params['sub'], true))
            && ($params['min'] === null || $price >= $params['min'] * 100)
            && ($params['max'] === null || $price <= $params['max'] * 100)
            && ((int)($product['stars'] ?? 0) >= $params['rating']);
    });

    $compare = [
        'price-asc' => fn ($a, $b) => catalog_price_cents($a) <=> catalog_price_cents($b),
        'price-desc' => fn ($a, $b) => catalog_price_cents($b) <=> catalog_price_cents($a),
        'rating' => fn ($a, $b) => (int)($b['stars'] ?? 0) <=> (int)($a['stars'] ?? 0),
    ][$params['sort']] ?? null;
    if ($compare) {
        uasort($filtered, $compare);
    }

    $total = count($filtered);
    $pages = max(1, (int)ceil($total / $perPage));
    $page = min($params['page'], $pages);
    $offset = ($page - 1) * $perPage;

    return [
        'items' => array_slice($filtered, $offset, $perPage, true),
        'total' => $total,
        'page' => $page,
        'pages' => $pages,
        'perPage' => $perPage,
        'from' => $total ? $offset + 1 : 0,
        'to' => min($offset + $perPage, $total),
        'params' => $params,
    ];
}

/** URL de la page courante avec modifications ; null supprime un paramètre. */
function catalog_url(array $changes = [], bool $keepPage = false): string
{
    $query = array_filter($_GET, fn ($value, $key) => $key !== 'page' || $keepPage, ARRAY_FILTER_USE_BOTH);
    foreach ($changes as $key => $value) {
        if ($value === null || $value === '' || $value === []) {
            unset($query[$key]);
        } else {
            $query[$key] = $value;
        }
    }
    $page = (int)($query['page'] ?? 1);
    if ($page <= 1) {
        unset($query['page']);
    }
    $path = basename($_SERVER['SCRIPT_NAME'] ?? 'shop-grid.php');
    return $query ? $path . '?' . http_build_query($query, '', '&') : $path;
}
