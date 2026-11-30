<?php $currentPage = basename($_SERVER['SCRIPT_NAME'] ?? ''); ?>
<div class="desktop-header container<?= $header['variant'] === 'logo' ? '' : ' desktop-header-with-title' ?>">
  <a class="desktop-brand" href="index.php" aria-label="L'art du meuble, accueil"><?php include __DIR__ . '/brand-logo.php'; ?></a>
  <nav class="desktop-nav" aria-label="Navigation principale">
    <?php foreach ([
        'index.php' => 'Accueil',
        'shop-grid.php' => 'Boutique',
        'catagory.php' => 'Catégories',
        'blog-grid.php' => 'Blog',
        'about-us.php' => 'À propos',
    ] as $navHref => $navLabel): ?>
    <a href="<?= $navHref ?>"<?= $currentPage === $navHref ? ' aria-current="page"' : '' ?>><?= $navLabel ?></a>
    <?php endforeach; ?>
  </nav>
  <nav class="desktop-account-nav" aria-label="Compte et contact">
    <a class="desktop-icon-link" href="wishlist-list.php" aria-label="Mes favoris"<?= $currentPage === 'wishlist-list.php' ? ' aria-current="page"' : '' ?>><i class="ti ti-heart" aria-hidden="true"></i></a>
    <div class="cart-icon-wrap"><a href="cart.php" aria-label="Panier"><i class="ti ti-basket-bolt" aria-hidden="true"></i><span data-cart-count>0</span></a></div>
    <button class="desktop-menu-button" type="button" data-bs-toggle="offcanvas" data-bs-target="#suhaOffcanvas" aria-controls="suhaOffcanvas" aria-label="Ouvrir le menu des catégories"><i class="ti ti-menu-2" aria-hidden="true"></i></button>
  </nav>
</div>
<?php if ($header['variant'] !== 'logo'): ?>
<div class="desktop-context container">
  <a href="<?= htmlspecialchars($header['back'], ENT_QUOTES, 'UTF-8') ?>" aria-label="Retour"><i class="ti ti-arrow-left" aria-hidden="true"></i></a>
  <?php $crumbMobile = false; include __DIR__ . '/breadcrumb.php'; ?>
</div>
<?php endif; ?>