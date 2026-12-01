<!DOCTYPE html>
<html lang="fr">
  <?php
  $pageMeta = [
      'title' => 'À propos | L\'art du meuble',
      'description' => 'L\'art du meuble, boutique de mobilier à Radès : qui nous sommes, comment commander et comment nous contacter.',
  ];
  include __DIR__ . '/inc/common/head.php';
  ?>
  <body class="page-information page-about-us page-legal">
    <!-- Preloader-->
    <?php include __DIR__ . '/inc/common/preloader.php'; ?>
    <!-- Header Area-->
    <?php
    $header = [
        'variant' => 'menu',
        'title' => 'À propos',
        'back' => 'index.php',
        'backClass' => 'back-button',
    ];
    include __DIR__ . '/inc/common/header.php';
    ?>
    <?php include __DIR__ . '/inc/common/sidebar.php'; ?>
    <main class="page-content-wrapper">
      <div class="container">
        <article class="privacy-policy-wrapper legal-wrapper py-3">
          <h1 class="h5 text-uppercase">À propos</h1>
          <p>L'art du meuble est une boutique de mobilier basée à Radès, en Tunisie. Retrouvez sur ce site nos catégories de meubles et passez commande en ligne.</p>
          <h2 class="h6">Notre boutique</h2>
          <p>Avenue Farhat Hached, Radès 2040, Tunisie.</p>
          <ul>
            <li>Email : <a href="mailto:lart_du_meuble_rades@yahoo.fr">lart_du_meuble_rades@yahoo.fr</a></li>
            <li>Téléphone : <a href="tel:+21697603211">+216 97 603 211</a></li>
          </ul>
          <h2 class="h6">Commander</h2>
          <p>Il n'y a pas de compte client : vous choisissez vos produits, validez votre panier puis renseignez vos coordonnées de livraison. Nous vous appelons ensuite pour confirmer la commande et organiser la livraison.</p>
          <p>Pour en savoir plus, consultez la page <a href="delivery-returns.php">Livraison et retours</a> et notre <a href="privacy-policy.php">politique de confidentialité</a>.</p>
          <h2 class="h6">Une question ?</h2>
          <p>Notre équipe vous répond par téléphone, par email ou via la page <a href="contact.php">Contact</a>.</p>
          <a class="btn btn-primary btn-lg w-100" href="contact.php"><i class="ti ti-mail" aria-hidden="true"></i> Nous contacter</a>
        </article>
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