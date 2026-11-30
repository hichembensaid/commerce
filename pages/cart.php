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
        'title' => 'Mon panier',
        'back' => 'shop-grid.php',
        'backClass' => 'back-button',
    ];
    include __DIR__ . '/inc/common/header.php';
    ?>
    <?php include __DIR__ . '/inc/common/sidebar.php'; ?>
    <div class="page-content-wrapper commerce-cart-page">
      <div class="container">
        <!-- Cart Wrapper-->
        <div class="cart-wrapper-area commerce-cart-layout py-3">
          <div class="cart-table card mb-3">
            <div class="table-responsive card-body">
              <table class="table mb-0">
                <thead class="visually-hidden"><tr><th scope="col">Supprimer</th><th scope="col">Produit</th><th scope="col">Nom et prix</th><th scope="col">Quantité</th></tr></thead>
                <tbody data-cart-items>
                  <tr data-cart-item data-product-id="ceramic-pot-set" data-product-name="Ceramic Pot Set" data-product-price="1210" data-product-image="assets/img/product/11.png">
                    <th scope="row"><button class="remove-product" type="button" data-cart-remove aria-label="Remove Ceramic Pot Set"><i class="ti ti-x" aria-hidden="true"></i></button></th>
                    <td><img class="rounded" src="assets/img/product/11.png" alt="Ceramic Pot Set"></td>
                    <td><a class="product-title" href="single-product.php">Ceramic Pot Set<span class="mt-1" data-cart-line-price>12 12.10 DT × 1</span></a></td>
                    <td>
                      <div class="quantity">
                        <label class="visually-hidden" for="cart-quantity-ceramic">Ceramic Pot Set quantity</label>
                        <input class="qty-text" id="cart-quantity-ceramic" data-cart-quantity type="number" min="1" max="99" value="1">
                      </div>
                    </td>
                  </tr>
                  <tr data-cart-item data-product-id="bluetooth-speaker" data-product-name="Bluetooth Speaker" data-product-price="987" data-product-image="assets/img/product/14.png">
                    <th scope="row"><button class="remove-product" type="button" data-cart-remove aria-label="Remove Bluetooth Speaker"><i class="ti ti-x" aria-hidden="true"></i></button></th>
                    <td><img class="rounded" src="assets/img/product/14.png" alt="Bluetooth Speaker"></td>
                    <td><a class="product-title" href="single-product.php">Bluetooth Speaker<span class="mt-1" data-cart-line-price>9 9.87 DT × 2</span></a></td>
                    <td>
                      <div class="quantity">
                        <label class="visually-hidden" for="cart-quantity-speaker">Bluetooth Speaker quantity</label>
                        <input class="qty-text" id="cart-quantity-speaker" data-cart-quantity type="number" min="1" max="99" value="2">
                      </div>
                    </td>
                  </tr>
                  <tr data-cart-item data-product-id="modern-gray-tops" data-product-name="Modern Gray Tops" data-product-price="700" data-product-image="assets/img/product/10.png">
                    <th scope="row"><button class="remove-product" type="button" data-cart-remove aria-label="Remove Modern Gray Tops"><i class="ti ti-x" aria-hidden="true"></i></button></th>
                    <td><img class="rounded" src="assets/img/product/10.png" alt="Modern Gray Tops"></td>
                    <td><a class="product-title" href="single-product.php">Modern Gray Tops<span class="mt-1" data-cart-line-price>7 7.00 DT × 1</span></a></td>
                    <td>
                      <div class="quantity">
                        <label class="visually-hidden" for="cart-quantity-tops">Modern Gray Tops quantity</label>
                        <input class="qty-text" id="cart-quantity-tops" data-cart-quantity type="number" min="1" max="99" value="1">
                      </div>
                    </td>
                  </tr>
                </tbody>
              </table>
              <p class="cart-empty-message text-center mb-0 py-4" data-cart-empty hidden>Votre panier est vide. <a href="shop-grid.php">Parcourir la boutique</a>.</p>
            </div>
          </div>
          <div class="commerce-cart-sidebar">
            <!-- Coupon Area-->
            <div class="card coupon-card mb-3">
              <div class="card-body">
                <div class="apply-coupon">
                  <h6 class="mb-0">Promotions</h6>
                  <p class="mb-0">Les codes promo ne sont pas activés dans cette démo.</p>
                </div>
              </div>
            </div>
            <!-- Cart Amount Area-->
            <div class="card cart-amount-area">
              <div class="card-body">
                <div class="d-flex align-items-center justify-content-between mb-2"><span>Sous-total</span><strong data-cart-subtotal>38,84 DT</strong></div>
                <div class="d-flex align-items-center justify-content-between mb-3"><span>Livraison</span><span>Calculée à la commande</span></div>
                <div class="d-flex align-items-center justify-content-between">
                  <h5 class="total-price mb-0">Total <span data-cart-total>38,84 DT</span></h5><a class="btn btn-primary" data-cart-checkout href="checkout.php">Commander<i class="ti ti-arrow-right"></i></a>
                </div>
              </div>
            </div>
            <p class="small text-muted mb-0" data-commerce-status role="status" aria-live="polite"></p>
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
