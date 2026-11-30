<?php
/**
 * Grille de produits paginée. Attend $catalog ; $cardTemplate = 'card-grid' (défaut) ou 'card-flash'.
 */
$cardTemplate = $cardTemplate ?? 'card-grid';
$cardOptions = [
    'class' => 'card product-card',
    'action' => 'wishlist',
];
?>
<?php if ($catalog['total']): ?>
<p class="catalog-summary" role="status">Produits <?= $catalog['from'] ?>–<?= $catalog['to'] ?> sur <?= $catalog['total'] ?></p>
<div class="row g-2 product-grid">
  <?php foreach ($catalog['items'] as $productId => $product): ?>
  <div class="col-6 col-md-4 product-grid-item">
    <?php include __DIR__ . '/../product/' . $cardTemplate . '.php'; ?>
  </div>
  <?php endforeach; ?>
</div>
<?php include __DIR__ . '/../common/pagination.php'; ?>
<?php else: ?>
<div class="catalog-empty text-center py-5" role="status">
  <i class="ti ti-mood-empty" aria-hidden="true"></i>
  <h2 class="h6">Aucun produit ne correspond à votre sélection</h2>
  <p>Essayez de modifier ou d'effacer certains filtres.</p>
  <a class="btn btn-primary" href="<?= htmlspecialchars(catalog_url(['cat' => null, 'sub' => null, 'min' => null, 'max' => null, 'rating' => null]), ENT_QUOTES, 'UTF-8') ?>"><i class="ti ti-refresh" aria-hidden="true"></i>Effacer les filtres</a>
</div>
<?php endif; ?>
