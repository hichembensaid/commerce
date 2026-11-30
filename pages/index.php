<?php $products = require __DIR__ . '/data/products.php'; ?>
<!DOCTYPE html>
<html lang="fr">
  <?php include __DIR__ . '/inc/common/head-home.php'; ?>
  <body class="home-page">
    <!-- Preloader-->
    <?php include __DIR__ . '/inc/common/preloader.php'; ?>
    <!-- Header Area -->
    <?php
    $header = [
        'variant' => 'logo',
    ];
    include __DIR__ . '/inc/common/header.php';
    ?>
    <?php include __DIR__ . '/inc/common/sidebar.php'; ?>
    <main class="page-content-wrapper">
      <!-- Search Form-->
      <div class="container pt-3">
        <?php $searchSuggestions = true; include __DIR__ . '/inc/common/search-form.php'; ?>
      </div>
      <!-- Hero Wrapper -->
      <div class="container">
        <div class="hero-wrapper pt-3">
          <div class="hero-slides swiper" role="region" aria-roledescription="carrousel" aria-label="Sélection du moment">
            <div class="swiper-wrapper">
              <!-- Single Hero Slide-->
              <div class="swiper-slide single-hero-slide hero-tone-sand">
                <div class="slide-content">
                  <div class="slide-text">
                    <span class="lart-eyebrow" data-animation="fadeInUp" data-delay="100ms" data-duration="1000ms">Salons</span>
                    <h2 class="hero-title" data-animation="fadeInUp" data-delay="200ms" data-duration="1000ms">L'assise parfaite</h2>
                    <p data-animation="fadeInUp" data-delay="400ms" data-duration="1000ms">Élégance et bien-être au quotidien.</p>
                    <a class="btn btn-primary" href="catagory.php" data-animation="fadeInUp" data-delay="600ms" data-duration="1000ms">Découvrir<i class="ti ti-arrow-right" aria-hidden="true"></i></a>
                  </div>
                  <div class="hero-visual"><img src="assets/img/product/2.png" alt="Canapé deux places gris à pieds fuselés" width="500" height="375" fetchpriority="high"></div>
                </div>
              </div>
              <!-- Single Hero Slide-->
              <div class="swiper-slide single-hero-slide hero-tone-clay">
                <div class="slide-content">
                  <div class="slide-text">
                    <span class="lart-eyebrow" data-animation="fadeInUp" data-delay="100ms" data-duration="1000ms">Luxe intérieur</span>
                    <h2 class="hero-title" data-animation="fadeInUp" data-delay="200ms" data-duration="1000ms">Le luxe chez vous</h2>
                    <p data-animation="fadeInUp" data-delay="400ms" data-duration="1000ms">Une collection pensée pour votre intérieur.</p>
                    <a class="btn btn-primary" href="catagory.php" data-animation="fadeInUp" data-delay="600ms" data-duration="1000ms">Voir la collection<i class="ti ti-arrow-right" aria-hidden="true"></i></a>
                  </div>
                  <div class="hero-visual"><img src="assets/img/product/8.png" alt="Fauteuil coque gris sur pieds en bois" width="300" height="300"></div>
                </div>
              </div>
              <!-- Single Hero Slide-->
              <div class="swiper-slide single-hero-slide hero-tone-stone">
                <div class="slide-content">
                  <div class="slide-text">
                    <span class="lart-eyebrow" data-animation="fadeInUp" data-delay="100ms" data-duration="1000ms">Mobilier premium</span>
                    <h2 class="hero-title" data-animation="fadeInUp" data-delay="200ms" data-duration="1000ms">Harmonie</h2>
                    <p data-animation="fadeInUp" data-delay="400ms" data-duration="1000ms">Vivez le design, chez vous.</p>
                    <a class="btn btn-primary" href="shop-grid.php" data-animation="fadeInUp" data-delay="600ms" data-duration="1000ms">Commander<i class="ti ti-arrow-right" aria-hidden="true"></i></a>
                  </div>
                  <div class="hero-visual"><img src="assets/img/product/5.png" alt="Fauteuil gris anthracite à pieds en bois clair" width="300" height="300"></div>
                </div>
              </div>
            </div>
            <div class="swiper-pagination"></div>
          </div>
        </div>
      </div>
      <section class="container home-intro" aria-labelledby="home-heading">
        <div class="home-intro-copy">
          <span class="lart-eyebrow">L'art du meuble · Radès</span>
          <h1 id="home-heading">Votre expert en mobilier en Tunisie</h1>
          <p>Découvrez notre collection exclusive de meubles de qualité : salles à manger, salons, chambres, bureaux et accessoires. Livraison partout en Tunisie.</p>
        </div>
        <div class="home-intro-actions">
          <a class="btn btn-primary btn-lg" href="shop-grid.php">Voir la boutique<i class="ti ti-arrow-right" aria-hidden="true"></i></a>
          <a class="btn btn-outline-primary btn-lg" href="contact.php"><i class="ti ti-phone" aria-hidden="true"></i>Nous contacter</a>
        </div>
      </section>
      <!-- Product Catagories -->
      <section class="product-catagories-wrapper home-section" aria-labelledby="home-categories-title">
        <div class="container">
          <div class="section-heading d-flex align-items-end justify-content-between">
            <h2 class="lart-section-title" id="home-categories-title">Nos catégories</h2><a class="section-link" href="catagory.php">Tout voir<i class="ti ti-arrow-right" aria-hidden="true"></i></a>
          </div>
          <div class="row g-2">
            <?php
            foreach ([
                ['Salles à Manger', 'ti-tools-kitchen-2', false],
                ['Salons Massif', 'ti-sofa', false],
                ['Chambres', 'ti-bed', false],
                ['Bureaux', 'ti-device-desktop', false],
                ['Tables', 'ti-table', false],
                ['Chaises', 'ti-armchair-2', false],
                ['Enfants', 'ti-baby-carriage', false],
                ['Promotions', 'ti-discount-2', true],
            ] as [$categoryLabel, $categoryIcon, $categoryActive]):
            ?>
            <!-- Catagory Card-->
            <div class="col-3">
              <div class="card catagory-card<?= $categoryActive ? ' active' : '' ?>">
                <div class="card-body px-2"><a href="catagory.php"><i class="ti <?= $categoryIcon ?>" aria-hidden="true"></i><span><?= $categoryLabel ?></span></a></div>
              </div>
            </div>
            <?php endforeach; ?>
          </div>
        </div>
      </section>
      <!-- Flash Sale Slide -->
      <section class="flash-sale-wrapper home-band home-section" aria-labelledby="home-flash-title">
        <div class="container">
          <div class="section-heading d-flex align-items-end justify-content-between">
            <h2 class="lart-section-title d-flex align-items-center" id="home-flash-title">Offres spéciales</h2>
            <!-- Please use event time this format: YYYY/MM/DD hh:mm:ss -->
            <?php
            $countdown = [
                'class' => 'sales-end-timer ps-0 d-flex align-items-center',
                'date' => '2027/12/31 14:21:59',
            ];
            include __DIR__ . '/inc/product/countdown.php';
            ?>
          </div>
          <!-- Flash Sale Slide-->
          <div class="flash-sale-slide swiper">
            <div class="swiper-wrapper">
              <!-- Flash Sale Card-->
              <?php
              foreach (['black-table-lamp', 'modern-sofa', 'classic-garden-chair', 'black-table-lamp', 'modern-sofa', 'classic-garden-chair'] as $productId):
                  $product = $products[$productId];
              ?>
              <div class="swiper-slide">
                <?php include __DIR__ . '/inc/product/card-flash.php'; ?>
              </div>
              <?php endforeach; ?>
            </div>
          </div>
        </div>
      </section>
      <!-- Reassurance -->
      <section class="container home-reassurance" aria-label="Nos engagements">
        <ul class="reassurance-list ps-0">
          <li>
            <span class="reassurance-icon"><i class="ti ti-truck-delivery" aria-hidden="true"></i></span>
            <span><strong>Livraison à domicile</strong><small>Partout en Tunisie</small></span>
          </li>
          <li>
            <span class="reassurance-icon"><i class="ti ti-headset" aria-hidden="true"></i></span>
            <span><strong>Assistance en ligne</strong><small>Toujours disponible pour vous</small></span>
          </li>
          <li>
            <span class="reassurance-icon"><i class="ti ti-tools" aria-hidden="true"></i></span>
            <span><strong>Service de montage</strong><small>Livré et monté chez vous</small></span>
          </li>
        </ul>
      </section>
      <!-- Top Products -->
      <section class="top-products-area home-section" aria-labelledby="home-popular-title">
        <div class="container">
          <div class="section-heading d-flex align-items-end justify-content-between">
            <h2 class="lart-section-title" id="home-popular-title">Produits populaires</h2><a class="section-link" href="shop-grid.php">Voir tout<i class="ti ti-arrow-right" aria-hidden="true"></i></a>
          </div>
          <div class="row g-2 product-grid">
            <!-- Product Card -->
            <?php
            $cardOptions = [
                'class' => 'card product-card',
                'action' => 'wishlist',
            ];
            foreach (['wooden-sofa', 'wooden-chair', 'roof-lamp', 'modern-office-chair'] as $productId):
                $product = $products[$productId];
            ?>
            <div class="col-6 product-grid-item">
              <?php include __DIR__ . '/inc/product/card-grid.php'; ?>
            </div>
            <?php endforeach; ?>
          </div>
        </div>
      </section>
      <!-- CTA Area -->
      <section class="container" aria-labelledby="home-cta-title">
        <div class="lart-cta">
          <div class="lart-cta-copy">
            <span class="lart-eyebrow">Bois massif</span>
            <h2 id="home-cta-title">Collection Bois Massif</h2>
            <p>Découvrez notre sélection de meubles en bois massif de qualité supérieure.</p>
            <a class="btn btn-light btn-lg" href="shop-grid.php">Voir la collection<i class="ti ti-arrow-right" aria-hidden="true"></i></a>
          </div>
          <div class="lart-cta-visual"><img src="assets/img/bg-img/21.jpg" alt="" width="1200" height="800" loading="lazy"></div>
        </div>
      </section>
      <!-- Weekly Best Sellers-->
      <section class="weekly-best-seller-area home-section" aria-labelledby="home-best-title">
        <div class="container">
          <div class="section-heading d-flex align-items-end justify-content-between">
            <h2 class="lart-section-title" id="home-best-title">Meilleures ventes</h2><a class="section-link" href="shop-grid.php">Voir tout<i class="ti ti-arrow-right" aria-hidden="true"></i></a>
          </div>
          <div class="row g-2 product-grid">
            <!-- Weekly Product Card -->
            <?php
            $cardOptions = [
                'action' => 'wishlist',
                'reviewsLabel' => 'avis',
            ];
            foreach (['modern-office-chair', 'wooden-chair', 'modern-sofa', 'roof-lamp'] as $productId):
                $product = $products[$productId];
            ?>
            <div class="col-12 product-list-item">
              <?php include __DIR__ . '/inc/product/card-list.php'; ?>
            </div>
            <?php endforeach; ?>
          </div>
        </div>
      </section>
      <!-- Discount Coupon Card-->
      <div class="container">
        <div class="discount-coupon-card p-4 p-lg-5">
          <div class="d-flex align-items-center gap-3">
            <div class="discountIcon"><img src="assets/img/core-img/discount.png" alt="" width="48" height="48"></div>
            <div class="text-content">
              <h2 class="h5 text-white mb-2">20% de réduction !</h2>
              <p class="text-white mb-0">Utilisez le code <span class="coupon-code">LART20</span> à la commande.</p>
            </div>
          </div>
        </div>
      </div>
      <!-- Featured Products Wrapper-->
      <section class="featured-products-wrapper home-section" aria-labelledby="home-featured-title">
        <div class="container">
          <div class="section-heading d-flex align-items-end justify-content-between">
            <h2 class="lart-section-title" id="home-featured-title">Produits spéciaux</h2><a class="section-link" href="flash-sale.php">Voir les promotions<i class="ti ti-arrow-right" aria-hidden="true"></i></a>
          </div>
          <div class="row g-2 product-grid">
            <!-- Featured Product Card-->
            <?php
            foreach (['classic-garden-chair', 'wooden-sofa', 'black-table-lamp'] as $productId):
                $product = $products[$productId];
            ?>
            <div class="col-4 product-grid-item">
              <?php include __DIR__ . '/inc/product/card-featured.php'; ?>
            </div>
            <?php endforeach; ?>
          </div>
        </div>
      </section>
      <section class="container pb-3 home-collections" aria-labelledby="home-collections-title">
        <div class="section-heading d-flex align-items-end justify-content-between">
          <h2 class="lart-section-title" id="home-collections-title">Nos collections</h2><a class="section-link" href="catagory.php">Voir toutes les collections<i class="ti ti-arrow-right" aria-hidden="true"></i></a>
        </div>
        <!-- Collection Grid-->
        <ul class="collection-grid ps-0">
          <?php
          // Chambres et Tables n'ont pas encore de visuel : une icône sert de repère provisoire.
          foreach ([
              ['Salles à Manger', 9, 'assets/img/product/8.png', 'ti-tools-kitchen-2'],
              ['Salons', 29, 'assets/img/product/2.png', 'ti-sofa'],
              ['Chambres', 4, null, 'ti-bed'],
              ['Bureaux', 11, 'assets/img/product/7.png', 'ti-device-desktop'],
              ['Chaises', 2, 'assets/img/product/3.png', 'ti-armchair-2'],
              ['Tables', 5, null, 'ti-table'],
          ] as [$collectionLabel, $collectionCount, $collectionImage, $collectionIcon]):
          ?>
          <!-- Collection Card-->
          <li>
            <a class="collection-tile" href="catagory.php">
              <span class="collection-media">
                <?php if ($collectionImage !== null): ?>
                <img src="<?= $collectionImage ?>" alt="" width="300" height="300" loading="lazy">
                <?php else: ?>
                <i class="ti <?= $collectionIcon ?>" aria-hidden="true"></i>
                <?php endif; ?>
              </span>
              <span class="collection-title"><span><?= $collectionLabel ?></span><span class="badge bg-primary" aria-label="<?= $collectionCount ?> produits"><?= $collectionCount ?></span></span>
            </a>
          </li>
          <?php endforeach; ?>
        </ul>
      </section>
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