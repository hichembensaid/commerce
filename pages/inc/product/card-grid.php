<?php
$cartProductId = (string)($product['id'] ?? ($productId ?? preg_replace('/[^a-z0-9-]+/', '-', strtolower($product['title']))));
$cartPriceCents = (int)round((float)preg_replace('/[^0-9.]/', '', $product['price']) * 100);
?>
<div class="<?= htmlspecialchars($cardOptions['class'], ENT_QUOTES, 'UTF-8') ?>" data-product-card data-product-price="<?= $cartPriceCents ?>" data-product-rating="<?= (int)($product['stars'] ?? 0) ?>" data-product-category="<?= htmlspecialchars($product['category'] ?? '', ENT_QUOTES, 'UTF-8') ?>" data-product-subcategory="<?= htmlspecialchars($product['subcategory'] ?? '', ENT_QUOTES, 'UTF-8') ?>" data-product-name="<?= htmlspecialchars($product['title'], ENT_QUOTES, 'UTF-8') ?>">
  <div class="card-body">
    <?php if (!empty($product['badge'])): ?><span class="<?= htmlspecialchars($product['badgeClass'] ?? 'badge', ENT_QUOTES, 'UTF-8') ?>"><?= htmlspecialchars($product['badge'], ENT_QUOTES, 'UTF-8') ?></span><?php endif; ?>
    <a class="<?= $cardOptions['action'] === 'delete' ? 'delete-btn' : 'wishlist-btn' ?>" href="#" aria-label="<?= $cardOptions['action'] === 'delete' ? 'Retirer ' : 'Ajouter ' ?><?= htmlspecialchars($product['title'], ENT_QUOTES, 'UTF-8') ?> <?= $cardOptions['action'] === 'delete' ? 'de la liste' : 'aux favoris' ?>"><i class="<?= $cardOptions['action'] === 'delete' ? 'ti ti-trash' : 'ti ti-heart' ?>" aria-hidden="true"></i></a>
    <a class="product-thumbnail d-block" href="<?= htmlspecialchars($product['href'], ENT_QUOTES, 'UTF-8') ?>"><img class="mb-2" src="<?= htmlspecialchars($product['image'], ENT_QUOTES, 'UTF-8') ?>" alt="<?= htmlspecialchars($product['title'], ENT_QUOTES, 'UTF-8') ?>">
      <?php
      if (($product['countdown'] ?? null) !== null) {
          $countdown = [
              'class' => 'offer-countdown-timer d-flex align-items-center shadow-sm',
              'date' => $product['countdown'],
          ];
          include __DIR__ . '/countdown.php';
      }
      ?>
    </a>
    <a class="product-title" href="<?= htmlspecialchars($product['href'], ENT_QUOTES, 'UTF-8') ?>"><?= htmlspecialchars($product['title'], ENT_QUOTES, 'UTF-8') ?></a>
    <?php
    $priceOptions = ['currencyIcon' => false, 'originalClass' => ''];
    include __DIR__ . '/price.php';
    $ratingOptions = ['variant' => 'stars', 'stars' => (int)($product['stars'] ?? 0)];
    include __DIR__ . '/rating.php';
    ?>
    <button class="btn btn-primary btn-sm" type="button" data-cart-add data-product-id="<?= htmlspecialchars($cartProductId, ENT_QUOTES, 'UTF-8') ?>" data-product-name="<?= htmlspecialchars($product['title'], ENT_QUOTES, 'UTF-8') ?>" data-product-price="<?= $cartPriceCents ?>" data-product-image="<?= htmlspecialchars($product['image'], ENT_QUOTES, 'UTF-8') ?>" aria-label="Ajouter <?= htmlspecialchars($product['title'], ENT_QUOTES, 'UTF-8') ?> au panier"><i class="ti ti-plus" aria-hidden="true"></i></button>
  </div>
</div>
