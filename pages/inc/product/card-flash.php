<div class="card flash-sale-card">
  <div class="card-body"><a href="<?= htmlspecialchars($product['href'], ENT_QUOTES, 'UTF-8') ?>"><img src="<?= htmlspecialchars($product['image'], ENT_QUOTES, 'UTF-8') ?>" alt="<?= htmlspecialchars($product['title'], ENT_QUOTES, 'UTF-8') ?>"><span class="product-title"><?= htmlspecialchars($product['title'], ENT_QUOTES, 'UTF-8') ?></span>
      <?php
      $priceOptions = ['currencyIcon' => false, 'originalClass' => 'real-price'];
      include __DIR__ . '/price.php';
      ?><span class="progress-title"><?= htmlspecialchars($product['sold'], ENT_QUOTES, 'UTF-8') ?></span>
      <div class="progress">
        <div class="<?= htmlspecialchars($product['progressClass'], ENT_QUOTES, 'UTF-8') ?>" role="progressbar" style="width: <?= htmlspecialchars($product['progress'], ENT_QUOTES, 'UTF-8') ?>%" aria-valuenow="<?= htmlspecialchars($product['progress'], ENT_QUOTES, 'UTF-8') ?>" aria-valuemin="0" aria-valuemax="100"></div>
      </div></a></div>
</div>
