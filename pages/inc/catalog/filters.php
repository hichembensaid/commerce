<?php
/**
 * Filtres du catalogue (formulaire GET). Attend $catalog (voir catalog_page()).
 */
$filterCategories = require __DIR__ . '/../../data/categories.php';
$filterParams = $catalog['params'];
$filterActive = catalog_active_filters($filterParams);
$filterAction = basename($_SERVER['SCRIPT_NAME'] ?? 'shop-grid.php');
?>
<div class="offcanvas-lg offcanvas-start suha-filter-offcanvas-wrap" tabindex="-1" id="suhaFilterOffcanvas" aria-label="Filtres">
  <button class="btn-close text-reset" type="button" data-bs-dismiss="offcanvas" aria-label="Fermer les filtres"></button>
  <div class="offcanvas-body">
    <form class="catalog-filters" method="get" action="<?= htmlspecialchars($filterAction, ENT_QUOTES, 'UTF-8') ?>" data-catalog-filters>
      <?php if ($filterParams['q'] !== ''): ?><input type="hidden" name="q" value="<?= htmlspecialchars($filterParams['q'], ENT_QUOTES, 'UTF-8') ?>"><?php endif; ?>
      <?php if ($filterParams['sort'] !== ''): ?><input type="hidden" name="sort" value="<?= htmlspecialchars($filterParams['sort'], ENT_QUOTES, 'UTF-8') ?>"><?php endif; ?>

      <div class="catalog-filters-head">
        <h2><i class="ti ti-adjustments-horizontal" aria-hidden="true"></i>Filtres<?php if ($filterActive): ?><span class="catalog-filters-badge"><?= $filterActive ?></span><?php endif; ?></h2>
        <?php if ($filterActive): ?>
        <a class="catalog-filters-reset" href="<?= htmlspecialchars(catalog_url(['cat' => null, 'sub' => null, 'min' => null, 'max' => null, 'rating' => null]), ENT_QUOTES, 'UTF-8') ?>"><i class="ti ti-refresh" aria-hidden="true"></i>Effacer</a>
        <?php endif; ?>
      </div>

      <details class="filter-group" open>
        <summary>Catégories</summary>
        <div class="filter-group-body">
          <ul class="filter-category-list">
            <li>
              <label class="filter-category"><input type="radio" name="cat" value=""<?= $filterParams['cat'] === '' ? ' checked' : '' ?>><i class="ti ti-layout-grid" aria-hidden="true"></i><span>Toutes les catégories</span></label>
            </li>
            <?php foreach ($filterCategories as $categorySlug => $category): ?>
            <li>
              <label class="filter-category"><input type="radio" name="cat" value="<?= $categorySlug ?>"<?= $filterParams['cat'] === $categorySlug ? ' checked' : '' ?>><i class="ti <?= $category['icon'] ?>" aria-hidden="true"></i><span><?= htmlspecialchars($category['label'], ENT_QUOTES, 'UTF-8') ?></span></label>
              <div class="filter-subs" data-filter-subs="<?= $categorySlug ?>"<?= $filterParams['cat'] === $categorySlug ? '' : ' hidden' ?>>
                <p class="filter-subs-title">Sous-catégories</p>
                <div class="filter-chips">
                  <?php foreach ($category['subs'] as $subSlug => $subLabel): ?>
                  <label class="filter-chip"><input type="checkbox" name="sub[]" value="<?= $subSlug ?>"<?= in_array($subSlug, $filterParams['sub'], true) ? ' checked' : '' ?>><span><?= htmlspecialchars($subLabel, ENT_QUOTES, 'UTF-8') ?></span></label>
                  <?php endforeach; ?>
                </div>
              </div>
            </li>
            <?php endforeach; ?>
          </ul>
        </div>
      </details>

      <details class="filter-group" open>
        <summary>Prix</summary>
        <div class="filter-group-body">
          <div class="filter-price">
            <div class="filter-price-field">
              <label for="filter-price-min">Min</label>
              <div class="filter-price-input"><input class="form-control" id="filter-price-min" name="min" type="number" min="0" step="1" inputmode="numeric" placeholder="0" value="<?= $filterParams['min'] !== null ? (float)$filterParams['min'] : '' ?>"><span aria-hidden="true">DT</span></div>
            </div>
            <span class="filter-price-sep" aria-hidden="true">–</span>
            <div class="filter-price-field">
              <label for="filter-price-max">Max</label>
              <div class="filter-price-input"><input class="form-control" id="filter-price-max" name="max" type="number" min="0" step="1" inputmode="numeric" placeholder="∞" value="<?= $filterParams['max'] !== null ? (float)$filterParams['max'] : '' ?>"><span aria-hidden="true">DT</span></div>
            </div>
          </div>
          <div class="filter-chips" role="group" aria-label="Tranches de prix">
            <button class="filter-chip filter-chip-button" type="button" data-price-preset="0-100">Moins de 100 DT</button>
            <button class="filter-chip filter-chip-button" type="button" data-price-preset="100-300">100 – 300 DT</button>
            <button class="filter-chip filter-chip-button" type="button" data-price-preset="300-800">300 – 800 DT</button>
            <button class="filter-chip filter-chip-button" type="button" data-price-preset="800-">Plus de 800 DT</button>
          </div>
        </div>
      </details>

      <details class="filter-group"<?= $filterParams['rating'] ? ' open' : '' ?>>
        <summary>Note minimum</summary>
        <div class="filter-group-body">
          <div class="filter-chips">
            <label class="filter-chip"><input type="radio" name="rating" value="0"<?= $filterParams['rating'] === 0 ? ' checked' : '' ?>><span>Toutes</span></label>
            <label class="filter-chip"><input type="radio" name="rating" value="4"<?= $filterParams['rating'] === 4 ? ' checked' : '' ?>><span>4 <i class="ti ti-star-filled" aria-hidden="true"></i> et plus</span></label>
            <label class="filter-chip"><input type="radio" name="rating" value="5"<?= $filterParams['rating'] === 5 ? ' checked' : '' ?>><span>5 <i class="ti ti-star-filled" aria-hidden="true"></i></span></label>
          </div>
        </div>
      </details>

      <div class="catalog-filters-foot">
        <p class="catalog-filters-count" role="status"><?= $catalog['total'] ?> produit<?= $catalog['total'] > 1 ? 's' : '' ?></p>
        <p class="small text-danger mb-2" data-commerce-status role="status" aria-live="polite"></p>
        <button class="btn btn-primary w-100" type="submit">Voir les produits</button>
      </div>
    </form>
  </div>
</div>
