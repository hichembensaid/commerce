<?php http_response_code(404); ?>
<!DOCTYPE html>
<html lang="fr">
  <?php
  $pageMeta = [
      'title' => 'Page introuvable | L\'art du meuble',
      'description' => 'La page demandée n\'existe pas ou a été déplacée.',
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
        'title' => 'Page introuvable',
        'back' => 'index.php',
        'backClass' => 'back-button',
    ];
    include __DIR__ . '/inc/common/header.php';
    ?>
    <?php include __DIR__ . '/inc/common/sidebar.php'; ?>
    <main class="page-content-wrapper page-contact-content py-3">
      <div class="container">
        <div class="contact-page-heading not-found-heading">
          <span class="contact-eyebrow"><i class="ti ti-error-404" aria-hidden="true"></i> Erreur 404</span>
          <h1>Cette page est introuvable</h1>
          <p>Le lien est peut-être incorrect, ou la page a été déplacée. Retrouvez nos meubles depuis la boutique.</p>
          <div class="d-flex flex-wrap justify-content-center gap-2 mt-3">
            <a class="btn btn-primary" href="index.php"><i class="ti ti-home" aria-hidden="true"></i>Retour à l'accueil</a>
            <a class="btn btn-outline-primary" href="shop-grid.php"><i class="ti ti-shopping-bag" aria-hidden="true"></i>Voir la boutique</a>
            <a class="btn btn-outline-primary" href="contact.php"><i class="ti ti-phone" aria-hidden="true"></i>Nous contacter</a>
          </div>
        </div>
      </div>
    </main>
    <!-- Internet Connection Status-->
    <?php include __DIR__ . '/inc/common/internet-status.php'; ?>
    <!-- Footer Nav-->
    <?php include __DIR__ . '/inc/common/footer.php'; ?>
    <!-- All JavaScript Files-->
    <?php
    $scripts = [
        'swiperFirst' => true,
        'network' => true,
        'otp' => false,
    ];
    include __DIR__ . '/inc/common/scripts.php';
    ?>
  </body>
</html>
