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
        'title' => 'Sous-catégorie',
        'back' => 'catagory.php',
        'backClass' => 'back-button',
    ];
    include __DIR__ . '/inc/common/header.php';
    ?>
    <div class="catalog-layout">
      <?php include __DIR__ . '/inc/catalog/filters.php'; ?>
    <div class="page-content-wrapper">
      <!-- Catagory Banner-->
      <div class="pt-3">
        <div class="container">
          <div class="catagory-single-img" style="background-image: url('assets/img/bg-img/5.jpg')"></div>
        </div>
      </div>
      <!-- Catagory Products -->
      <div class="top-products-area py-3">
        <div class="container">
          <div class="section-heading">
            <h6>Produits</h6>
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