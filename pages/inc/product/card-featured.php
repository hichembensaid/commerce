<div class="card featured-product-card">
  <div class="card-body">
    <span class="badge badge-warning custom-badge"><i class="ti ti-star-filled"></i></span>
    <div class="product-thumbnail-side">
      <a class="product-thumbnail d-block" href="<?= htmlspecialchars($product['href'], ENT_QUOTES, 'UTF-8') ?>"><img src="<?= htmlspecialchars($product['image'], ENT_QUOTES, 'UTF-8') ?>" alt="<?= htmlspecialchars($product['title'], ENT_QUOTES, 'UTF-8') ?>"></a>
    </div>
    <div class="product-description">
      <a class="product-title d-block" href="<?= htmlspecialchars($product['href'], ENT_QUOTES, 'UTF-8') ?>"><?= htmlspecialchars($product['title'], ENT_QUOTES, 'UTF-8') ?></a>
      <?php
      $priceOptions = ['currencyIcon' => false, 'originalClass' => ''];
      include __DIR__ . '/price.php';
      ?>
    </div>
  </div>
</div>
