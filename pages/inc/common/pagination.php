<?php
/**
 * Pagination numérotée. Attend $catalog (voir catalog_page()).
 */
$activePage = $catalog['page'];
$lastPage = $catalog['pages'];
if ($lastPage <= 1) {
    return;
}

// 1 … p-1 p p+1 … dernière, ou toutes les pages quand il y en a peu.
if ($lastPage <= 7) {
    $numbers = range(1, $lastPage);
} else {
    $numbers = array_unique(array_filter([1, $activePage - 1, $activePage, $activePage + 1, $lastPage], fn ($n) => $n >= 1 && $n <= $lastPage));
    sort($numbers);
}
$pageUrl = fn (int $number): string => catalog_url(['page' => $number], true);
?>
<nav class="catalog-pagination" aria-label="Pagination des produits">
  <ul>
    <li>
      <?php if ($activePage > 1): ?>
      <a class="catalog-page-link catalog-page-nav" rel="prev" href="<?= htmlspecialchars($pageUrl($activePage - 1), ENT_QUOTES, 'UTF-8') ?>"><i class="ti ti-chevron-left" aria-hidden="true"></i><span>Précédent</span></a>
      <?php else: ?>
      <span class="catalog-page-link catalog-page-nav is-disabled" aria-disabled="true"><i class="ti ti-chevron-left" aria-hidden="true"></i><span>Précédent</span></span>
      <?php endif; ?>
    </li>
    <?php $previous = 0; foreach ($numbers as $number): ?>
    <?php if ($number - $previous > 1): ?><li class="catalog-page-gap" aria-hidden="true">…</li><?php endif; ?>
    <li>
      <?php if ($number === $activePage): ?>
      <span class="catalog-page-link is-current" aria-current="page" aria-label="Page <?= $number ?>"><?= $number ?></span>
      <?php else: ?>
      <a class="catalog-page-link" href="<?= htmlspecialchars($pageUrl($number), ENT_QUOTES, 'UTF-8') ?>" aria-label="Page <?= $number ?>"><?= $number ?></a>
      <?php endif; ?>
    </li>
    <?php $previous = $number; endforeach; ?>
    <li>
      <?php if ($activePage < $lastPage): ?>
      <a class="catalog-page-link catalog-page-nav" rel="next" href="<?= htmlspecialchars($pageUrl($activePage + 1), ENT_QUOTES, 'UTF-8') ?>"><span>Suivant</span><i class="ti ti-chevron-right" aria-hidden="true"></i></a>
      <?php else: ?>
      <span class="catalog-page-link catalog-page-nav is-disabled" aria-disabled="true"><span>Suivant</span><i class="ti ti-chevron-right" aria-hidden="true"></i></span>
      <?php endif; ?>
    </li>
  </ul>
</nav>
