<!DOCTYPE html>
<html lang="fr">
  <?php
  $pageMeta = [
      'title' => 'Hors ligne | L\'art du meuble',
      'description' => 'Vous êtes actuellement hors ligne.',
  ];
  include __DIR__ . '/inc/common/head.php';
  ?>
  <body class="page-information page-contact page-content-wide">
    <!-- Preloader-->
    <?php include __DIR__ . '/inc/common/preloader.php'; ?>
    <!-- Header Area-->
    <?php
    $header = [
        'variant' => 'menu',
        'title' => 'Hors ligne',
        'back' => 'index.php',
        'backClass' => 'back-button',
    ];
    include __DIR__ . '/inc/common/header.php';
    ?>
    <?php include __DIR__ . '/inc/common/sidebar.php'; ?>
    <main class="page-content-wrapper page-contact-content py-3">
      <div class="container">
        <div class="contact-page-heading not-found-heading">
          <span class="contact-eyebrow"><i class="ti ti-wifi-off" aria-hidden="true"></i> Hors ligne</span>
          <h1>Vous n'êtes pas connecté</h1>
          <p>Impossible de charger cette page sans connexion internet. Vérifiez votre réseau puis réessayez. Votre panier est conservé sur cet appareil.</p>
          <div class="d-flex flex-wrap justify-content-center gap-2 mt-3">
            <button class="btn btn-primary" type="button" onclick="window.location.reload()"><i class="ti ti-refresh" aria-hidden="true"></i>Réessayer</button>
            <a class="btn btn-outline-primary" href="tel:+21697603211"><i class="ti ti-phone" aria-hidden="true"></i>Nous appeler</a>
          </div>
        </div>
      </div>
    </main>
    <!-- All JavaScript Files-->
    <?php
    $scripts = [
        'swiperFirst' => true,
        'network' => false,
        'otp' => false,
    ];
    include __DIR__ . '/inc/common/scripts.php';
    ?>
  </body>
</html>
