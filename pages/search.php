<?php
require_once __DIR__ . '/inc/catalog/helpers.php';
$products = require __DIR__ . '/data/products.php';

$query = catalog_params($_GET)['q'];
$catalog = $query === ''
    ? ['items' => [], 'total' => 0, 'page' => 1, 'pages' => 1, 'from' => 0, 'to' => 0]
    : catalog_page(catalog_unique_products($products));
$count = $catalog['total'];
?>
<!DOCTYPE html>
<html lang="fr">
  <?php
  $pageMeta = [
      'title' => ($query !== '' ? 'Recherche : ' . $query : 'Recherche') . ' | L\'art du meuble',
      'description' => 'Recherchez un meuble dans la collection L\'art du meuble.',
  ];
  include __DIR__ . '/inc/common/head.php';
  ?>
  <body class="page-information page-content-wide page-search">
    <!-- Preloader-->
    <?php include __DIR__ . '/inc/common/preloader.php'; ?>
    <!-- Header Area-->
    <?php
    $header = [
        'variant' => 'menu',
        'title' => 'Recherche',
        'back' => 'shop-grid.php',
        'backClass' => 'back-button',
    ];
    include __DIR__ . '/inc/common/header.php';
    ?>
    <?php include __DIR__ . '/inc/common/sidebar.php'; ?>
    <main class="page-content-wrapper">
      <div class="container py-3">
        <div class="mb-3">
          <?php $searchValue = $query; include __DIR__ . '/inc/common/search-form.php'; ?>
        </div>
        <?php if ($query === ''): ?>
        <p class="search-status text-center py-4 mb-0" role="status">Saisissez un mot pour rechercher un produit.</p>
        <?php elseif ($count === 0): ?>
        <div class="search-status text-center py-4" role="status">
          <h1 class="h5">Aucun résultat pour « <?= htmlspecialchars($query, ENT_QUOTES, 'UTF-8') ?> »</h1>
          <p>Vérifiez l'orthographe ou essayez un mot plus général.</p>
          <a class="btn btn-primary" href="shop-grid.php"><i class="ti ti-shopping-bag" aria-hidden="true"></i>Voir toute la boutique</a>
        </div>
        <?php else: ?>
        <h1 class="h6 mb-3" role="status"><?= $count ?> résultat<?= $count > 1 ? 's' : '' ?> pour « <?= htmlspecialchars($query, ENT_QUOTES, 'UTF-8') ?> »</h1>
        <?php include __DIR__ . '/inc/catalog/grid.php'; ?>
        <?php endif; ?>
      </div>
    </main>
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
