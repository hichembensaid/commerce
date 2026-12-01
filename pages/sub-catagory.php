<?php
require_once __DIR__ . '/inc/catalog/helpers.php';
$products = require __DIR__ . '/data/products.php';
$uniqueProducts = catalog_unique_products($products);
$catalog = catalog_page($uniqueProducts);
$categories = require __DIR__ . '/data/categories.php';

$esc = static fn ($value): string => htmlspecialchars((string)$value, ENT_QUOTES, 'UTF-8');
$activeCat = $catalog['params']['cat'];
$activeSubs = $catalog['params']['sub'];
$currentCategory = $categories[$activeCat] ?? null;

// Produits par catégorie / sous-catégorie, et image de repli : celle du premier produit.
$categoryCounts = [];
$subCounts = [];
$categoryImages = [];
foreach ($uniqueProducts as $product) {
    $c = $product['category'] ?? '';
    $s = $product['subcategory'] ?? '';
    $categoryCounts[$c] = ($categoryCounts[$c] ?? 0) + 1;
    $subCounts[$c][$s] = ($subCounts[$c][$s] ?? 0) + 1;
    if (!empty($product['image'])) {
        $categoryImages[$c] = $categoryImages[$c] ?? $product['image'];
    }
}

$categoryTitle = $currentCategory['label'] ?? 'Toutes les catégories';
$categoryDescription = trim((string)($currentCategory['description'] ?? ''));
$categoryEyebrow = $currentCategory ? 'Catégorie' : 'Catalogue';

// Une seule sous-catégorie sélectionnée : la présentation passe à son niveau.
if ($currentCategory && count($activeSubs) === 1 && isset($currentCategory['subs'][$activeSubs[0]])) {
    $categoryTitle = $currentCategory['subs'][$activeSubs[0]];
    $categoryDescription = trim((string)($currentCategory['subDescriptions'][$activeSubs[0]] ?? $categoryDescription));
    $categoryEyebrow = $currentCategory['label'];
} elseif (!$currentCategory) {
    $categoryDescription = 'Parcourez tous nos meubles : salon, chambre, salle à manger, bureau, salle de bain, entrée, extérieur et décoration. Choisissez une catégorie pour affiner votre sélection.';
}

$pageMeta = [
    'title' => $categoryTitle . ' | L\'art du meuble',
    'description' => mb_strimwidth($categoryDescription, 0, 160, '…'),
];
$categoryImage = $currentCategory['image'] ?? ($activeCat !== '' ? ($categoryImages[$activeCat] ?? '') : '');
$categoryCount = $catalog['total'];

// Sans catégorie choisie, la section présente les catégories ; sinon ses sous-catégories.
$tiles = [];
if ($currentCategory) {
    foreach ($currentCategory['subs'] as $subSlug => $subLabel) {
        $tiles[] = [
            'label' => $subLabel,
            'description' => $currentCategory['subDescriptions'][$subSlug] ?? '',
            'icon' => $currentCategory['icon'],
            'count' => $subCounts[$activeCat][$subSlug] ?? 0,
            'href' => catalog_url(['cat' => $activeCat, 'sub' => [$subSlug]]),
            'active' => in_array($subSlug, $activeSubs, true),
        ];
    }
} else {
    foreach ($categories as $slug => $category) {
        $tiles[] = [
            'label' => $category['label'],
            'description' => $category['description'] ?? '',
            'icon' => $category['icon'],
            'count' => $categoryCounts[$slug] ?? 0,
            'href' => catalog_url(['cat' => $slug, 'sub' => null]),
            'active' => false,
        ];
    }
}
?>
<!DOCTYPE html>
<html lang="fr">
  <?php include __DIR__ . '/inc/common/head.php'; ?>
  <body>
    <!-- Preloader-->
    <?php include __DIR__ . '/inc/common/preloader.php'; ?>
    <!-- Header Area-->
    <?php
    $header = [
        'variant' => 'filter',
        'title' => 'Sous-catégorie',
        'back' => 'catagory.php',
        'backClass' => 'back-button',
    ];
    include __DIR__ . '/inc/common/header.php';
    ?>
    <div class="catalog-layout">
      <?php include __DIR__ . '/inc/catalog/filters.php'; ?>
    <div class="page-content-wrapper">
      <!-- Présentation de la catégorie -->
      <div class="pt-3">
        <div class="container">
          <section class="category-hero<?= $categoryImage === '' ? ' category-hero--no-image' : '' ?>" aria-labelledby="category-title">
            <?php if ($categoryImage !== ''): ?>
            <div class="category-hero-media"><img src="<?= $esc($categoryImage) ?>" alt="<?= $esc($categoryTitle) ?>" loading="lazy"></div>
            <?php else: ?>
            <div class="category-hero-media category-hero-placeholder" aria-hidden="true"><i class="ti <?= $esc($currentCategory['icon'] ?? 'ti-layout-grid') ?>"></i></div>
            <?php endif; ?>
            <div class="category-hero-body">
              <p class="category-hero-eyebrow"><?= $esc($categoryEyebrow) ?></p>
              <h1 class="category-hero-title" id="category-title"><?= $esc($categoryTitle) ?></h1>
              <?php if ($categoryDescription !== ''): ?>
              <p class="category-hero-text"><?= $esc($categoryDescription) ?></p>
              <?php endif; ?>
              <span class="category-hero-count"><i class="ti ti-package" aria-hidden="true"></i><?= $categoryCount ?> produit<?= $categoryCount > 1 ? 's' : '' ?></span>
            </div>
          </section>
        </div>
      </div>
      <!-- Sous-catégories -->
      <?php if ($tiles): ?>
      <section class="category-subs py-3" aria-labelledby="subs-title">
        <div class="container">
          <div class="section-heading">
            <h2 class="h6" id="subs-title"><?= $currentCategory ? 'Sous-catégories' : 'Explorer les catégories' ?></h2>
          </div>
          <ul class="category-subs-grid list-unstyled mb-0">
            <?php foreach ($tiles as $tile): ?>
            <li>
              <a class="category-sub-card<?= $tile['active'] ? ' is-active' : '' ?>" href="<?= $esc($tile['href']) ?>"<?= $tile['active'] ? ' aria-current="true"' : '' ?>>
                <span class="category-sub-icon" aria-hidden="true"><i class="ti <?= $esc($tile['icon']) ?>"></i></span>
                <span class="category-sub-name"><?= $esc($tile['label']) ?></span>
                <?php if ($tile['description'] !== ''): ?>
                <span class="category-sub-desc"><?= $esc($tile['description']) ?></span>
                <?php endif; ?>
                <span class="category-sub-count"><?= $tile['count'] ?> produit<?= $tile['count'] > 1 ? 's' : '' ?></span>
              </a>
            </li>
            <?php endforeach; ?>
          </ul>
        </div>
      </section>
      <?php endif; ?>
      <!-- Produits -->
      <div class="top-products-area py-3">
        <div class="container">
          <div class="section-heading">
            <h2 class="h6">Produits</h2>
          </div>
          <?php include __DIR__ . '/inc/catalog/grid.php'; ?>
        </div>
      </div>
    </div>
    </div>
    <!-- Internet Connection Status-->
    <?php include __DIR__ . '/inc/common/internet-status.php'; ?>
    <!-- Footer Nav-->
    <?php include __DIR__ . '/inc/common/footer.php'; ?>
    <!-- All JavaScript Files-->
    <?php
    $scripts = [
        'swiperFirst' => true,
        'network' => true,
        'otp' => false,
    ];
    include __DIR__ . '/inc/common/scripts.php';
    ?>
  </body>
</html>