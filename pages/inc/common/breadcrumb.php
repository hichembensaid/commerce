<?php
/**
 * Fil d'ariane. Utilise $currentPage (desktop-nav.php) et $header['title'] pour le dernier élément.
 * $crumbMobile = true : version affichée sous l'en-tête mobile (sans JSON-LD).
 * Les pages absentes de $crumbParents n'ont que « Accueil » comme parent.
 */
$crumbParents = [
    'flash-sale.php' => ['catagory.php'],
    'single-product.php' => ['catagory.php'],
    'search.php' => ['catagory.php'],
    'checkout.php' => ['cart.php'],
    'blog-details.php' => ['blog-grid.php'],
];
$crumbLabels = [
    'catagory.php' => 'Boutique',
    'cart.php' => 'Panier',
    'blog-grid.php' => 'Blog',
];

$crumbs = [['Accueil', 'index.php']];
foreach ($crumbParents[$currentPage] ?? [] as $parent) {
    $crumbs[] = [$crumbLabels[$parent] ?? $parent, $parent];
}
foreach ($header['crumbExtra'] ?? [] as $extraCrumb) {
    $crumbs[] = $extraCrumb;
}
$crumbs[] = [$header['crumb'] ?? $header['title'], null];

$crumbBase = 'https://' . ($_SERVER['HTTP_HOST'] ?? 'example.com') . rtrim(dirname($_SERVER['SCRIPT_NAME'] ?? '/'), '/\\') . '/';
$crumbJson = [
    '@context' => 'https://schema.org',
    '@type' => 'BreadcrumbList',
    'itemListElement' => [],
];
foreach ($crumbs as $position => [$crumbLabel, $crumbHref]) {
    $item = ['@type' => 'ListItem', 'position' => $position + 1, 'name' => $crumbLabel];
    if ($crumbHref !== null) {
        $item['item'] = $crumbBase . $crumbHref;
    }
    $crumbJson['itemListElement'][] = $item;
}
?>
<nav class="site-breadcrumb<?= $crumbMobile ? ' site-breadcrumb-mobile' : '' ?>" aria-label="Fil d'ariane">
  <ol>
    <?php foreach ($crumbs as [$crumbLabel, $crumbHref]): ?>
    <?php if ($crumbHref !== null): ?>
    <li><a href="<?= htmlspecialchars($crumbHref, ENT_QUOTES, 'UTF-8') ?>"><?= htmlspecialchars($crumbLabel, ENT_QUOTES, 'UTF-8') ?></a></li>
    <?php else: ?>
    <li aria-current="page"><?= htmlspecialchars($crumbLabel, ENT_QUOTES, 'UTF-8') ?></li>
    <?php endif; ?>
    <?php endforeach; ?>
  </ol>
</nav>
<?php if (!$crumbMobile): ?>
<script type="application/ld+json"><?= json_encode($crumbJson, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES | JSON_HEX_TAG) ?></script>
<?php endif; ?>
