<?php $products = require __DIR__ . '/data/products.php'; ?>
<!DOCTYPE html>
<html lang="fr">
  <?php include __DIR__ . '/inc/common/head.php'; ?>
  <body>
    <!-- Preloader-->
    <?php include __DIR__ . '/inc/common/preloader.php'; ?>
    <!-- Header Area-->
    <?php
    $header = [
        'variant' => 'menu',
        'title' => 'Mes favoris',
        'back' => 'index.php',
        'backClass' => 'back-button',
    ];
    include __DIR__ . '/inc/common/header.php';
    ?>
    <?php include __DIR__ . '/inc/common/sidebar.php'; ?>
    <div class="page-content-wrapper">
      <div class="py-3">
        <div class="container">
          <div class="section-heading d-flex align-items-center justify-content-between">
            <h6>Mes favoris</h6>
            <!-- Layout Options-->
            <?php
            $layoutOptions = [
                'grid' => 'wishlist-grid.php',
                'list' => 'wishlist-list.php',
                'active' => 'list',
            ];
            include __DIR__ . '/inc/catalog/layout-options.php';
            ?>
          </div>
          <div class="row g-2 product-grid">
                        <?php
                        $cardOptions = [
                            'action' => 'delete',
                            'reviewsLabel' => 'reviews',
                        ];
                        foreach (['nescafe-coffee-jar', 'modern-office-chair', 'beach-sunglasses', 'meow-mix-cat-food'] as $productId):
                            $product = $products[$productId];
                        ?>
                        <div class="col-12 product-list-item">
                          <?php include __DIR__ . '/inc/product/card-list.php'; ?>
                        </div>
                        <?php endforeach; ?>
            <!-- Select All Products-->
            <div class="col-12">
              <div class="select-all-products-btn mt-2"><a class="btn btn-primary btn-lg w-100" href="#">Ajouter tout au panier<i class="ti ti-circle-check"></i></a></div>
            </div>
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