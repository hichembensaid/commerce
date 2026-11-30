<div class="offcanvas offcanvas-start suha-offcanvas-wrap" tabindex="-1" id="suhaOffcanvas" aria-label="Main navigation">
      <!-- Close button-->
      <button class="btn-close btn-close-white" type="button" data-bs-dismiss="offcanvas" aria-label="Close"></button>
      <!-- Offcanvas body-->
      <div class="offcanvas-body">
        <!-- Sidenav Profile-->
        <div class="sidenav-profile">
          <div class="user-profile"><img src="assets/img/core-img/logo_medium.png" alt=""></div>
          <div class="user-info">
            <h5 class="user-name mb-1 text-white">L'art du meuble</h5>
            <div class="sidenav-theme-toggle">
              <div class="form-check form-switch dark-mode-switch">
                <input class="form-check-input" type="checkbox" id="darkSwitch">
                <label class="form-check-label" for="darkSwitch"><i class="ti ti-moon" aria-hidden="true"></i>Mode sombre</label>
              </div>
            </div>
          </div>
        </div>
        <!-- Sidenav Nav-->
        <ul class="sidenav-nav ps-0">
          <?php foreach (require __DIR__ . '/../../data/categories.php' as $categorySlug => $category): ?>
          <li class="suha-dropdown-menu"><a href="shop-grid.php?cat=<?= $categorySlug ?>"><i class="ti <?= $category['icon'] ?>"></i><?= htmlspecialchars($category['label'], ENT_QUOTES, 'UTF-8') ?></a>
            <ul>
              <?php foreach ($category['subs'] as $subSlug => $subLabel): ?>
              <li><a href="shop-grid.php?cat=<?= $categorySlug ?>&amp;sub=<?= $subSlug ?>"><?= htmlspecialchars($subLabel, ENT_QUOTES, 'UTF-8') ?></a></li>
              <?php endforeach; ?>
            </ul>
          </li>
          <?php endforeach; ?>
          <li><a href="shop-grid.php"><i class="ti ti-shopping-bag"></i>Tous les produits</a></li>
        </ul>
      </div>
    </div>
