<?php
require_once __DIR__ . '/inc/catalog/helpers.php';
$products = require __DIR__ . '/data/products.php';
$flashProducts = array_filter(catalog_unique_products($products), fn ($product) => isset($product['progress']));
$catalog = catalog_page($flashProducts);
$cardTemplate = 'card-flash';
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
        'title' => 'Ventes flash',
        'back' => 'index.php',
        'backClass' => 'back-button',
    ];
    include __DIR__ . '/inc/common/header.php';
    ?>
    <div class="catalog-layout">
      <?php include __DIR__ . '/inc/catalog/filters.php'; ?>
    <div class="page-content-wrapper">
      <!-- Flash Sale -->
      <div class="top-products-area py-3">
        <div class="container">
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