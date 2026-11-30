<?php $products = require __DIR__ . '/data/products.php'; ?>
<!DOCTYPE html>
<html lang="fr">
  <?php include __DIR__ . '/inc/common/head-product.php'; ?>
  <body>
    <!-- Preloader-->
    <?php include __DIR__ . '/inc/common/preloader.php'; ?>
    <!-- Header Area-->
    <?php
    $header = [
        'variant' => 'menu',
        'title' => 'Détails du produit',
        'crumb' => 'Flower Ceramic Pots',
        'back' => 'shop-grid.php',
        'backClass' => 'back-button',
    ];
    include __DIR__ . '/inc/common/header.php';
    ?>
    <?php include __DIR__ . '/inc/common/sidebar.php'; ?>
    <main class="page-content-wrapper commerce-product-page">
      <div class="commerce-product-layout">
      <div class="product-slide-wrapper" aria-label="Flower Ceramic Pots product images">
        <div class="product-slides swiper">
          <div class="swiper-wrapper">
            <!-- Single Product Slide-->
            <div class="swiper-slide single-product-slide" style="background-image: url('assets/img/bg-img/6.jpg')"></div>
            <!-- Single Product Slide-->
            <div class="swiper-slide single-product-slide" style="background-image: url('assets/img/bg-img/10.jpg')"></div>
            <!-- Single Product Slide-->
            <div class="swiper-slide single-product-slide" style="background-image: url('assets/img/bg-img/11.jpg')"></div>
          </div>
          <!-- Navigation buttons-->
          <div class="product-slide-prev"><i class="ti ti-chevron-left"></i></div>
          <div class="product-slide-next"><i class="ti ti-chevron-right"></i></div>
        </div>
        <!-- Video Button--><a class="video-btn shadow-sm" id="singleProductVideoBtn" href="https://www.youtube.com/watch?v=lFGvqvPh5jI"><i class="ti ti-player-play"></i></a>
      </div>
      <div class="product-description commerce-product-purchase" itemscope itemtype="https://schema.org/Product">
        <meta itemprop="image" content="assets/img/bg-img/6.jpg">
        <meta itemprop="description" content="Decorative flower ceramic pots. Check the selected colour and size and review delivery and return information before ordering.">
        <!-- Product Title & Meta Data-->
        <div class="product-title-meta-data bg-white mb-3 py-3">
          <div class="container d-flex justify-content-between mb-2">
            <div class="p-title-price">
              <h1 class="h5 mb-1" itemprop="name">Flower Ceramic Pots</h1>
              <div class="sale-price mb-0 lh-1" itemprop="offers" itemscope itemtype="https://schema.org/Offer">
                <meta itemprop="priceCurrency" content="USD">
                <meta itemprop="price" content="38.00">
                <span aria-label="Price">38.00 DT</span>
              </div>
            </div>
            <div class="p-wishlist-share"><a href="wishlist-list.php"><i class="ti ti-heart"></i></a></div>
          </div>
          <!-- Ratings-->
          <div class="product-ratings">
            <div class="container d-flex align-items-center justify-content-between">
              <div class="ratings d-flex align-items-center gap-1"><span>No customer ratings yet</span></div>
              <div class="total-result-of-ratings"><span>Demo item</span></div>
            </div>
          </div>
        </div>
        <div class="product-delivery-info bg-white mb-3 py-3">
          <div class="container">
            <p class="mb-1"><i class="ti ti-truck me-1" aria-hidden="true"></i>Shipping options and costs are shown at checkout.</p>
            <p class="small text-muted mb-0">Please review the seller's delivery and return terms before placing an order.</p>
          </div>
        </div>
        <!-- Selection Panel-->
        <div class="selection-panel bg-white mb-3 py-3">
          <div class="container d-flex align-items-center justify-content-between">
            <!-- Choose Color-->
            <div class="choose-color-wrapper">
              <p class="mb-1 font-weight-bold">Color</p>
              <div class="choose-color-radio d-flex align-items-center">
                <!-- Single Radio Input-->
                <div class="form-check mb-0">
                  <input class="form-check-input blue" id="colorRadio1" type="radio" name="colorRadio" aria-label="Blue" data-option-label="Blue" checked>
                  <label class="form-check-label" for="colorRadio1" aria-label="Blue"></label>
                </div>
                <!-- Single Radio Input-->
                <div class="form-check mb-0">
                  <input class="form-check-input yellow" id="colorRadio2" type="radio" name="colorRadio" aria-label="Yellow" data-option-label="Yellow">
                  <label class="form-check-label" for="colorRadio2" aria-label="Yellow"></label>
                </div>
                <!-- Single Radio Input-->
                <div class="form-check mb-0">
                  <input class="form-check-input green" id="colorRadio3" type="radio" name="colorRadio" aria-label="Green" data-option-label="Green">
                  <label class="form-check-label" for="colorRadio3" aria-label="Green"></label>
                </div>
                <!-- Single Radio Input-->
                <div class="form-check mb-0">
                  <input class="form-check-input purple" id="colorRadio4" type="radio" name="colorRadio" aria-label="Purple" data-option-label="Purple">
                  <label class="form-check-label" for="colorRadio4" aria-label="Purple"></label>
                </div>
              </div>
            </div>
            <!-- Choose Size-->
            <div class="choose-size-wrapper text-end">
              <p class="mb-1 font-weight-bold">Size</p>
              <div class="choose-size-radio d-flex align-items-center">
                <!-- Single Radio Input-->
                <div class="form-check mb-0 me-2">
                  <input class="form-check-input" id="sizeRadio1" type="radio" name="sizeRadio" data-option-label="Size S">
                  <label class="form-check-label" for="sizeRadio1">S</label>
                </div>
                <!-- Single Radio Input-->
                <div class="form-check mb-0 me-2">
                  <input class="form-check-input" id="sizeRadio2" type="radio" name="sizeRadio" data-option-label="Size M" checked>
                  <label class="form-check-label" for="sizeRadio2">M</label>
                </div>
                <!-- Single Radio Input-->
                <div class="form-check mb-0 me-2">
                  <input class="form-check-input" id="sizeRadio3" type="radio" name="sizeRadio" data-option-label="Size L">
                  <label class="form-check-label" for="sizeRadio3">L</label>
                </div>
              </div>
            </div>
          </div>
        </div>
        <!-- Add To Cart-->
        <div class="cart-form-wrapper bg-white mb-3 py-3">
          <div class="container">
            <form class="cart-form gap-3" action="#" data-product-form>
              <div class="order-plus-minus d-flex align-items-center">
                <button class="quantity-button-handler minus" type="button" aria-label="Decrease quantity"><i class="ti ti-minus" aria-hidden="true"></i></button>
                <label class="visually-hidden" for="product-quantity">Quantity</label>
                <input class="form-control cart-quantity-input" id="product-quantity" type="number" min="1" max="99" step="1" name="quantity" value="1" inputmode="numeric">
                <button class="quantity-button-handler plus" type="button" aria-label="Increase quantity"><i class="ti ti-plus" aria-hidden="true"></i></button>
              </div>
              <button class="btn btn-primary" type="submit" data-cart-add data-product-id="flower-ceramic-pots" data-product-name="Flower Ceramic Pots" data-product-price="3800" data-product-image="assets/img/product/11.png">Add to cart · 38.00 DT</button>
            </form>
            <p class="small text-muted mt-2 mb-0" data-commerce-status role="status" aria-live="polite"></p>
          </div>
        </div>
      </div>
      </div>
      <div class="commerce-product-details pb-3">
        <!-- Product Specification-->
        <div class="p-specification bg-white mb-3 py-3">
          <div class="container">
            <h2 class="h6">About these ceramic flower pots</h2>
            <p>Decorative ceramic pots for displaying flowers around the home. Choose a colour and size above, then review the seller's delivery, returns and warranty terms before ordering.</p>
            <ul class="mb-3 ps-3">
              <li><i class="ti ti-info-circle me-1"></i>Shipping costs are calculated at checkout.</li>
              <li><i class="ti ti-info-circle me-1"></i>Review the seller's return policy before ordering.</li>
              <li><i class="ti ti-info-circle me-1"></i>Contact the seller for warranty information.</li>
            </ul>
            <p class="mb-0">This storefront is a demo. Product availability and purchases are not confirmed.</p>
          </div>
        </div>
        <!-- Product Video -->
        <div class="bg-img bg-overlay" style="background-image: url(assets/img/product/18.jpg)">
          <div class="video-cta-content d-flex align-items-center justify-content-center">
            <div class="video-text text-center">
              <h4 class="mb-4">Summer Clothing</h4><a class="btn btn-warning rounded-circle" id="videoButton" href="https://www.youtube.com/watch?v=lFGvqvPh5jI"><i class="ti ti-player-play"></i></a>
            </div>
          </div>
        </div>
        <div class="pb-3"></div>
        <!-- Related Products Slides-->
        <div class="related-product-wrapper bg-white py-3 mb-3">
          <div class="container">
            <div class="section-heading d-flex align-items-center justify-content-between">
              <h6>Related Products</h6><a class="btn btn-sm btn-secondary" href="shop-grid.php">View all</a>
            </div>
            <!-- Related Products Slider-->
            <div class="related-product-slide swiper">
              <div class="swiper-wrapper">
                <!-- Product Card-->
                <?php
                $cardOptions = [
                    'class' => 'card product-card bg-gray shadow-none',
                    'action' => 'wishlist',
                ];
                foreach (['beach-cap', 'wooden-sofa', 'roof-lamp', 'sneaker-shoes-index', 'wooden-chair', 'polo-shirts'] as $productId):
                    $product = $products[$productId];
                ?>
                <div class="swiper-slide">
                  <?php include __DIR__ . '/inc/product/card-grid.php'; ?>
                </div>
                <?php endforeach; ?>
              </div>
            </div>
          </div>
        </div>
        <!-- Rating & Review Wrapper -->
        <section class="rating-and-review-wrapper bg-white py-3 mb-3" aria-labelledby="product-reviews">
          <div class="container">
            <h2 class="h6" id="product-reviews">Customer reviews</h2>
            <p class="mb-0">No verified customer reviews are available for this demo product yet.</p>
          </div>
        </section>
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
