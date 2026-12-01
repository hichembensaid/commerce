<?php
$products = require __DIR__ . '/data/products.php';

$pageProduct = [
    'id' => 'flower-ceramic-pots',
    'name' => 'Flower Ceramic Pots',
    'priceCents' => 3800,
    'cartImage' => 'assets/img/product/11.png',
    'gallery' => [
        'assets/img/bg-img/6.jpg',
        'assets/img/bg-img/10.jpg',
        'assets/img/bg-img/11.jpg',
    ],
    'video' => 'https://www.youtube.com/watch?v=lFGvqvPh5jI',
];
$pageProductName = htmlspecialchars($pageProduct['name'], ENT_QUOTES, 'UTF-8');
$pageProductPrice = number_format($pageProduct['priceCents'] / 100, 2, ',', ' ') . ' DT';
$pageProductImageCount = count($pageProduct['gallery']);
?>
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
        'crumb' => $pageProduct['name'],
        'back' => 'shop-grid.php',
        'backClass' => 'back-button',
    ];
    include __DIR__ . '/inc/common/header.php';
    ?>
    <?php include __DIR__ . '/inc/common/sidebar.php'; ?>
    <main class="page-content-wrapper commerce-product-page">
      <div class="commerce-product-layout">
        <!-- Galerie-->
        <section class="product-slide-wrapper commerce-product-gallery" aria-label="Images du produit <?= $pageProductName ?>">
          <div class="commerce-product-stage">
            <div class="product-slides swiper">
              <div class="swiper-wrapper">
                <?php foreach ($pageProduct['gallery'] as $galleryIndex => $galleryImage): ?>
                <div class="swiper-slide single-product-slide">
                  <img src="<?= htmlspecialchars($galleryImage, ENT_QUOTES, 'UTF-8') ?>" alt="<?= $pageProductName ?>, image <?= $galleryIndex + 1 ?> sur <?= $pageProductImageCount ?>" width="1920" height="600" decoding="async"<?= $galleryIndex === 0 ? ' fetchpriority="high"' : ' loading="lazy"' ?>>
                </div>
                <?php endforeach; ?>
              </div>
              <!-- Navigation buttons-->
              <button class="product-slide-prev" type="button" aria-label="Image précédente"><i class="ti ti-chevron-left" aria-hidden="true"></i></button>
              <button class="product-slide-next" type="button" aria-label="Image suivante"><i class="ti ti-chevron-right" aria-hidden="true"></i></button>
            </div>
            <!-- Video Button-->
            <a class="video-btn" id="singleProductVideoBtn" href="<?= htmlspecialchars($pageProduct['video'], ENT_QUOTES, 'UTF-8') ?>" aria-label="Voir la vidéo du produit"><i class="ti ti-player-play-filled" aria-hidden="true"></i><span>Vidéo</span></a>
            <p class="commerce-product-counter" aria-hidden="true"><span data-product-slide-current>1</span> / <?= $pageProductImageCount ?></p>
          </div>
          <ul class="commerce-product-thumbs" aria-label="Choisir une image">
            <?php foreach ($pageProduct['gallery'] as $galleryIndex => $galleryImage): ?>
            <li>
              <button type="button" data-product-thumb aria-label="Afficher l'image <?= $galleryIndex + 1 ?> sur <?= $pageProductImageCount ?>"<?= $galleryIndex === 0 ? ' aria-current="true"' : '' ?>>
                <img src="<?= htmlspecialchars($galleryImage, ENT_QUOTES, 'UTF-8') ?>" alt="" width="1920" height="600" loading="lazy" decoding="async">
              </button>
            </li>
            <?php endforeach; ?>
          </ul>
        </section>
        <!-- Informations et achat-->
        <section class="commerce-product-purchase" aria-labelledby="product-title" itemscope itemtype="https://schema.org/Product">
          <meta itemprop="image" content="<?= htmlspecialchars($pageProduct['gallery'][0], ENT_QUOTES, 'UTF-8') ?>">
          <meta itemprop="description" content="Pots décoratifs en céramique pour fleurs. Consultez les informations de livraison et de retour avant de commander.">
          <div class="commerce-product-topline">
            <span class="lart-eyebrow">Article de démonstration</span>
            <a class="commerce-product-wishlist" href="wishlist-list.php" aria-label="Mes favoris"><i class="ti ti-heart" aria-hidden="true"></i></a>
          </div>
          <h1 class="commerce-product-title" id="product-title" itemprop="name"><?= $pageProductName ?></h1>
          <p class="commerce-product-rating"><i class="ti ti-star" aria-hidden="true"></i><a href="#product-reviews">Aucun avis client pour le moment</a></p>
          <p class="commerce-product-price" itemprop="offers" itemscope itemtype="https://schema.org/Offer">
            <meta itemprop="priceCurrency" content="TND">
            <meta itemprop="price" content="<?= number_format($pageProduct['priceCents'] / 100, 2, '.', '') ?>">
            <span class="visually-hidden">Prix :</span> <?= $pageProductPrice ?>
          </p>
          <!-- Add To Cart-->
          <div class="cart-form-wrapper">
            <form class="cart-form" action="#" data-product-form>
              <div class="order-plus-minus" role="group" aria-label="Quantité">
                <button class="quantity-button-handler minus" type="button" aria-label="Diminuer la quantité"><i class="ti ti-minus" aria-hidden="true"></i></button>
                <label class="visually-hidden" for="product-quantity">Quantité</label>
                <input class="form-control cart-quantity-input" id="product-quantity" type="number" min="1" max="99" step="1" name="quantity" value="1" inputmode="numeric">
                <button class="quantity-button-handler plus" type="button" aria-label="Augmenter la quantité"><i class="ti ti-plus" aria-hidden="true"></i></button>
              </div>
              <button class="btn btn-primary btn-lg" type="submit" data-cart-add data-product-id="<?= htmlspecialchars($pageProduct['id'], ENT_QUOTES, 'UTF-8') ?>" data-product-name="<?= $pageProductName ?>" data-product-price="<?= (int)$pageProduct['priceCents'] ?>" data-product-image="<?= htmlspecialchars($pageProduct['cartImage'], ENT_QUOTES, 'UTF-8') ?>"><i class="ti ti-basket-plus" aria-hidden="true"></i>Ajouter au panier · <?= $pageProductPrice ?></button>
            </form>
            <p class="commerce-product-status" data-commerce-status role="status" aria-live="polite"></p>
          </div>
          <ul class="commerce-product-assurances product-delivery-info">
            <li><i class="ti ti-truck" aria-hidden="true"></i><span>Les options et les frais de livraison sont indiqués lors de la commande.</span></li>
            <li><i class="ti ti-info-circle" aria-hidden="true"></i><span>Consultez les conditions de <a href="delivery-returns.php">livraison et de retour</a> du vendeur avant de passer commande.</span></li>
          </ul>
        </section>
      </div>
      <div class="commerce-product-details">
        <!-- Product Specification-->
        <section class="p-specification commerce-product-section commerce-product-about" aria-labelledby="product-about-title">
          <h2 class="lart-section-title" id="product-about-title">À propos de ces pots en céramique</h2>
          <div class="commerce-product-about-body">
            <p class="commerce-product-lead">Pots décoratifs en céramique pour mettre en valeur vos fleurs dans toute la maison. Consultez les conditions de livraison, de retour et de garantie du vendeur avant de commander.</p>
            <ul class="commerce-product-facts">
              <li><i class="ti ti-truck" aria-hidden="true"></i><span>Les frais de livraison sont calculés lors de la commande.</span></li>
              <li><i class="ti ti-arrow-back-up" aria-hidden="true"></i><span>Consultez la <a href="delivery-returns.php">politique de retour</a> du vendeur avant de commander.</span></li>
              <li><i class="ti ti-shield-check" aria-hidden="true"></i><span>Contactez le vendeur pour toute information sur la <a href="warranty.php">garantie</a>.</span></li>
            </ul>
            <p class="commerce-product-note"><i class="ti ti-info-circle" aria-hidden="true"></i><span>Cette boutique est une démonstration. La disponibilité des produits et les achats ne sont pas confirmés.</span></p>
          </div>
        </section>
        <!-- Related Products Slides-->
        <section class="related-product-wrapper commerce-product-section" aria-labelledby="product-related-title">
          <div class="section-heading d-flex align-items-center justify-content-between">
            <h2 class="lart-section-title" id="product-related-title">Produits similaires</h2><a class="section-link" href="shop-grid.php">Voir tout<i class="ti ti-arrow-right" aria-hidden="true"></i></a>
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
        </section>
        <!-- Rating & Review Wrapper -->
        <section class="rating-and-review-wrapper commerce-product-section commerce-product-reviews" id="product-reviews" aria-labelledby="product-reviews-title">
          <h2 class="lart-section-title" id="product-reviews-title">Avis clients</h2>
          <p class="mb-0"><i class="ti ti-message-circle" aria-hidden="true"></i><span>Aucun avis client vérifié n'est encore disponible pour ce produit de démonstration.</span></p>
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
