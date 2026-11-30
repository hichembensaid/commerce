<?php if ($header['variant'] === 'logo'): ?>
<div class="header-area" id="headerArea">
      <?php include __DIR__ . '/desktop-nav.php'; ?>
      <div class="mobile-header container h-100 d-flex align-items-center justify-content-between gap-2 d-flex">
        <!-- Logo Wrapper-->
        <div class="logo-wrapper"><a href="index.php" aria-label="L'art du meuble, accueil"><?php include __DIR__ . '/brand-logo.php'; ?></a></div>
        <div class="navbar-logo-container d-flex align-items-center gap-2">
          <!-- Cart Icon -->
          <div class="cart-icon-wrap"><a href="cart.php" aria-label="Panier"><i class="ti ti-basket-bolt" aria-hidden="true"></i><span data-cart-count>0</span></a></div>
          <!-- Navbar Toggler -->
          <button class="suha-navbar-toggler" type="button" aria-label="Ouvrir le menu" data-bs-toggle="offcanvas" data-bs-target="#suhaOffcanvas" aria-controls="suhaOffcanvas">
            <div><span></span><span></span><span></span></div>
          </button>
        </div>
      </div>
    </div>
<?php else: ?>
<div class="header-area" id="headerArea">
      <?php include __DIR__ . '/desktop-nav.php'; ?>
      <div class="mobile-header container h-100 d-flex align-items-center justify-content-between gap-2">
        <!-- Back Button-->
        <div class="<?= htmlspecialchars($header['backClass'], ENT_QUOTES, 'UTF-8') ?>"><a href="<?= htmlspecialchars($header['back'], ENT_QUOTES, 'UTF-8') ?>" aria-label="Retour"><i class="ti ti-arrow-left" aria-hidden="true"></i></a></div>
        <!-- Page Title-->
        <div class="page-heading">
          <h6 class="mb-0"><?= htmlspecialchars($header['title'], ENT_QUOTES, 'UTF-8') ?></h6>
        </div>
        <div class="mobile-header-actions d-flex align-items-center gap-2">
          <div class="cart-icon-wrap"><a href="cart.php" aria-label="Panier"><i class="ti ti-basket-bolt" aria-hidden="true"></i><span data-cart-count>0</span></a></div>
          <?php if ($header['variant'] === 'filter'): ?>
          <!-- Filter Option-->
          <button class="filter-option ms-2" type="button" aria-label="Ouvrir les filtres" data-bs-toggle="offcanvas" data-bs-target="#suhaFilterOffcanvas" aria-controls="suhaFilterOffcanvas"><i class="ti ti-adjustments-horizontal" aria-hidden="true"></i></button>
          <!-- Main Navigation-->
          <button class="suha-navbar-toggler" type="button" aria-label="Ouvrir le menu" data-bs-toggle="offcanvas" data-bs-target="#suhaOffcanvas" aria-controls="suhaOffcanvas">
            <div><span></span><span></span><span></span></div>
          </button>
          <?php else: ?>
          <!-- Navbar Toggler-->
          <button class="suha-navbar-toggler" type="button" aria-label="Ouvrir le menu" data-bs-toggle="offcanvas" data-bs-target="#suhaOffcanvas" aria-controls="suhaOffcanvas">
            <div><span></span><span></span><span></span></div>
          </button>
          <?php endif; ?>
        </div>
      </div>
    </div>
<?php endif; ?>
<?php if ($header['variant'] !== 'logo'): ?>
<?php $crumbMobile = true; include __DIR__ . '/breadcrumb.php'; ?>
<?php endif; ?>
  <?php if ($header['variant'] === 'filter'): ?>
  <?php include __DIR__ . '/sidebar.php'; ?>
  <?php endif; ?>
