<?php
require_once __DIR__ . '/inc/catalog/helpers.php';
$products = require __DIR__ . '/data/products.php';
$catalog = catalog_page(catalog_unique_products($products));
?>
<!DOCTYPE html>
<html lang="fr">
  <?php include __DIR__ . '/inc/common/head-category.php'; ?>
  <body>
    <!-- Preloader-->
    <?php include __DIR__ . '/inc/common/preloader.php'; ?>
    <!-- Header Area-->
    <?php
    $header = [
        'variant' => 'filter',
        'title' => 'Catégorie',
        'back' => 'index.php',
        'backClass' => 'back-button',
    ];
    include __DIR__ . '/inc/common/header.php';
    ?>
    <div class="catalog-layout">
      <?php include __DIR__ . '/inc/catalog/filters.php'; ?>
    <div class="page-content-wrapper">
      <div class="container">
        <!-- Catagory Banner-->
        <div class="pt-3">
          <div class="catagory-single-img" style="background-image: url('assets/img/bg-img/5.jpg')"></div>
        </div>
        <header class="py-3">
          <h1 class="h4 mb-2">Shop product categories</h1>
          <p class="mb-0">Browse fashion, groceries, health and beauty, sports, home appliances, travel and products for families. Open a category to explore matching products.</p>
        </header>
        <!-- Product Catagories-->
        <div class="product-catagories-wrapper py-3">
          <div class="section-heading">
            <h2 class="h6">Explore categories</h2>
          </div>
          <div class="product-catagory-wrap">
            <div class="row g-2">
              <!-- Catagory Card -->
              <div class="col-3">
                <div class="card catagory-card">
                  <div class="card-body px-2"><a href="sub-catagory.php"><img src="assets/img/core-img/woman-clothes.png" alt="Women's clothing"><span>Women's Fashion</span></a></div>
                </div>
              </div>
              <!-- Catagory Card -->
              <div class="col-3">
                <div class="card catagory-card">
                  <div class="card-body px-2"><a href="sub-catagory.php"><img src="assets/img/core-img/grocery.png" alt="Groceries and pet supplies"><span>Groceries &amp; Pets</span></a></div>
                </div>
              </div>
              <!-- Catagory Card -->
              <div class="col-3">
                <div class="card catagory-card">
                  <div class="card-body px-2"><a href="sub-catagory.php"><img src="assets/img/core-img/shampoo.png" alt="Health and beauty products"><span>Health &amp; Beauty</span></a></div>
                </div>
              </div>
              <!-- Catagory Card -->
              <div class="col-3">
                <div class="card catagory-card">
                  <div class="card-body px-2"><a href="sub-catagory.php"><img src="assets/img/core-img/rowboat.png" alt="Sports and outdoor equipment"><span>Sports &amp; Outdoors</span></a></div>
                </div>
              </div>
              <!-- Catagory Card -->
              <div class="col-3">
                <div class="card catagory-card">
                  <div class="card-body px-2"><a href="sub-catagory.php"><img src="assets/img/core-img/tv-table.png" alt="Home appliances"><span>Home Appliance</span></a></div>
                </div>
              </div>
              <!-- Catagory Card -->
              <div class="col-3">
                <div class="card catagory-card">
                  <div class="card-body px-2"><a href="sub-catagory.php"><img src="assets/img/core-img/beach.png" alt="Travel accessories"><span>Tour &amp; Travels</span></a></div>
                </div>
              </div>
              <!-- Catagory Card -->
              <div class="col-3">
                <div class="card catagory-card">
                  <div class="card-body px-2"><a href="sub-catagory.php"><img src="assets/img/core-img/baby-products.png" alt="Mother and baby products"><span>Mother &amp; Baby</span></a></div>
                </div>
              </div>
              <!-- Catagory Card -->
              <div class="col-3">
                <div class="card catagory-card active">
                  <div class="card-body px-2"><a href="sub-catagory.php"><img src="assets/img/core-img/price-tag.png" alt="Clearance sale products"><span>Clearance Sale</span></a></div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <!-- Top Products-->
        <div class="top-products-area pb-3">
          <div class="section-heading">
            <h6>Products</h6>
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