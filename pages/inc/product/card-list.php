<div class="card horizontal-product-card">
  <div class="d-flex align-items-center">
    <div class="product-thumbnail-side">
      <a class="product-thumbnail d-block" href="<?= htmlspecialchars($product['href'], ENT_QUOTES, 'UTF-8') ?>"><img src="<?= htmlspecialchars($product['image'], ENT_QUOTES, 'UTF-8') ?>" alt="<?= htmlspecialchars($product['title'], ENT_QUOTES, 'UTF-8') ?>"></a>
      <a class="<?= $cardOptions['action'] === 'delete' ? 'delete-btn' : 'wishlist-btn' ?>" href="#" aria-label="<?= $cardOptions['action'] === 'delete' ? 'Retirer ' : 'Ajouter ' ?><?= htmlspecialchars($product['title'], ENT_QUOTES, 'UTF-8') ?> <?= $cardOptions['action'] === 'delete' ? 'de la liste' : 'aux favoris' ?>"><i class="<?= $cardOptions['action'] === 'delete' ? 'ti ti-trash' : 'ti ti-heart' ?>" aria-hidden="true"></i></a>
    </div>
    <div class="product-description">
      <a class="product-title d-block" href="<?= htmlspecialchars($product['href'], ENT_QUOTES, 'UTF-8') ?>"><?= htmlspecialchars($product['title'], ENT_QUOTES, 'UTF-8') ?></a>
      <?php
      $priceOptions = ['currencyIcon' => true, 'originalClass' => ''];
      include __DIR__ . '/price.php';
      $ratingOptions = isset($product['rating']) ? ['variant' => 'summary', 'reviewsLabel' => $cardOptions['reviewsLabel']] : ['variant' => 'stars', 'stars' => (int)($product['stars'] ?? 0)];
      include __DIR__ . '/rating.php';
      ?>
    </div>
  </div>
</div>
