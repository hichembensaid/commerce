<?php
/**
 * Barre de recherche du site.
 * Variables optionnelles : $searchValue (valeur initiale), $searchSuggestions (true pour afficher les raccourcis).
 */
$searchValue = $searchValue ?? '';
$searchSuggestions = $searchSuggestions ?? false;
$suggestions = [
    'Canapés' => 'shop-grid.php?cat=salon&sub=canapes',
    'Chaises' => 'shop-grid.php?cat=salle-a-manger&sub=chaises',
    'Tables' => 'shop-grid.php?cat=salle-a-manger&sub=tables',
    'Lits' => 'shop-grid.php?cat=chambre&sub=lits',
    'Bureaux' => 'shop-grid.php?cat=bureau&sub=bureaux',
    'Luminaires' => 'shop-grid.php?cat=decoration&sub=luminaires',
];
?>
<div class="store-search">
  <form class="store-search-form" action="search.php" method="get" role="search">
    <label class="visually-hidden" for="store-search">Rechercher des produits</label>
    <i class="ti ti-search store-search-icon" aria-hidden="true"></i>
    <input class="store-search-input" id="store-search" name="q" type="search" value="<?= htmlspecialchars($searchValue, ENT_QUOTES, 'UTF-8') ?>" placeholder="Rechercher un canapé, une table, un bureau…" autocomplete="off" maxlength="100">
    <button class="store-search-submit" type="submit" aria-label="Rechercher"><span>Rechercher</span><i class="ti ti-arrow-right" aria-hidden="true"></i></button>
  </form>
  <?php if ($searchSuggestions): ?>
  <ul class="store-search-tags" aria-label="Recherches populaires">
    <li class="store-search-tags-label">Populaire :</li>
    <?php foreach ($suggestions as $suggestionLabel => $suggestionHref): ?>
    <li><a href="<?= htmlspecialchars($suggestionHref, ENT_QUOTES, 'UTF-8') ?>"><?= htmlspecialchars($suggestionLabel, ENT_QUOTES, 'UTF-8') ?></a></li>
    <?php endforeach; ?>
  </ul>
  <?php endif; ?>
</div>
