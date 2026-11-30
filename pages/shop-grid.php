<?php
require_once __DIR__ . '/inc/catalog/helpers.php';
$products = require __DIR__ . '/data/products.php';
$catalog = catalog_page(catalog_unique_products($products));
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
        'title' => 'Boutique',
        'back' => 'index.php',
        'backClass' => 'back-button',
    ];
    include __DIR__ . '/inc/common/header.php';
    ?>
    <div class="catalog-layout">
      <?php include __DIR__ . '/inc/catalog/filters.php'; ?>
    <main class="page-content-wrapper">
      <div class="py-3">
        <div class="container">
          <?php include __DIR__ . '/inc/catalog/toolbar.php'; ?>
          <div class="mb-3"></div>
          <?php include __DIR__ . '/inc/catalog/grid.php'; ?>
        </div>
      </div>
    </main>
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