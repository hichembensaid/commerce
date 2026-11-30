<!DOCTYPE html>
<html lang="fr">
  <?php
  $pageMeta = [
      'title' => 'Site vitrine | L\'art du meuble',
      'description' => 'Découvrez les services, les horaires et les coordonnées de votre professionnel avec ce modèle de site vitrine L\'art du meuble.',
  ];
  include __DIR__ . '/inc/common/head.php';
  ?>
  <body class="page-information page-showcase page-content-wide">
    <?php include __DIR__ . '/inc/common/preloader.php'; ?>
    <?php
    $header = [
        'variant' => 'menu',
        'title' => 'Site vitrine',
        'back' => 'index.php',
        'backClass' => 'back-button',
    ];
    include __DIR__ . '/inc/common/header.php';
    ?>
    <?php include __DIR__ . '/inc/common/sidebar.php'; ?>
    <main class="page-content-wrapper py-3">
      <div class="container">
        <section class="showcase-hero card mb-4">
          <div class="showcase-hero-copy">
            <span class="showcase-eyebrow"><span></span> Cabinet indépendant · Paris 11<sup>e</sup></span>
            <h1>Le bon conseil.<br><em>Le bon geste.</em></h1>
            <p>Un accompagnement de proximité, pensé autour de vos besoins. Nous prenons le temps de comprendre votre projet avant de vous proposer la bonne solution.</p>
            <div class="d-flex flex-wrap gap-2">
              <a class="btn btn-primary btn-lg" href="contact.php">Parlons de votre projet <i class="ti ti-arrow-up-right" aria-hidden="true"></i></a>
              <a class="showcase-text-link" href="#services">Explorer nos services <i class="ti ti-arrow-down" aria-hidden="true"></i></a>
            </div>
            <div class="showcase-proof"><div><strong>12 ans</strong><span>d’expérience</span></div><div><strong>4,9/5</strong><span>avis clients</span></div><div><strong>100%</strong><span>sur mesure</span></div></div>
          </div>
          <div class="showcase-hero-visual">
            <img src="assets/img/bg-img/15.jpg" alt="Un studio de travail lumineux où l’équipe accompagne ses clients">
            <div class="showcase-visual-caption"><i class="ti ti-sparkles" aria-hidden="true"></i><span>À vos côtés, à chaque étape</span></div>
          </div>
        </section>

        <section class="card mb-3" id="services">
          <div class="card-body">
            <div class="section-heading d-flex justify-content-between align-items-center">
              <div><span class="showcase-section-kicker">Ce que nous faisons</span><h2 class="h4">Des solutions bien pensées</h2></div><span class="showcase-section-index">01 / 03</span>
            </div>
            <p class="mb-3">Du premier échange au suivi, vous avez un interlocuteur unique et une réponse adaptée.</p>
            <div class="row g-3">
              <div class="col-12 col-md-4"><article class="showcase-service h-100"><span class="showcase-service-number">01</span><i class="ti ti-message-circle-2" aria-hidden="true"></i><h3 class="h5 mt-3">Conseil personnalisé</h3><p class="mb-0">Un premier échange pour comprendre votre besoin et définir ensemble les prochaines étapes.</p></article></div>
              <div class="col-12 col-md-4"><article class="showcase-service h-100"><span class="showcase-service-number">02</span><i class="ti ti-tool" aria-hidden="true"></i><h3 class="h5 mt-3">Intervention soignée</h3><p class="mb-0">Une prestation de qualité, réalisée avec soin et dans le respect de votre budget.</p></article></div>
              <div class="col-12 col-md-4"><article class="showcase-service h-100"><span class="showcase-service-number">03</span><i class="ti ti-heart-handshake" aria-hidden="true"></i><h3 class="h5 mt-3">Suivi durable</h3><p class="mb-0">Un accompagnement après intervention, parce que la confiance se construit dans le temps.</p></article></div>
            </div>
          </div>
        </section>

        <div class="row g-3 mb-3">
          <div class="col-12 col-lg-7">
            <section class="card h-100">
              <div class="card-body">
                <div class="section-heading"><span class="showcase-section-kicker">Notre approche</span><h2 class="h4">Du travail bien fait,<br>et des relations simples.</h2></div>
                <div class="showcase-about d-flex align-items-center gap-3">
                  <img src="assets/img/bg-img/16.jpg" alt="L’équipe échange autour d’un projet" loading="lazy">
                  <div><h3 class="h6">Une équipe proche de vous</h3><p class="mb-0">Depuis plus de dix ans, nous accompagnons particuliers et entreprises avec la même exigence : écouter, expliquer clairement et tenir nos engagements.</p></div>
                </div>
              </div>
            </section>
          </div>
          <div class="col-12 col-lg-5">
            <section class="card h-100">
              <div class="card-body">
                <div class="section-heading"><span class="showcase-section-kicker">En toute transparence</span><h2 class="h4">Nos tarifs</h2></div>
                <ul class="showcase-price-list list-unstyled mb-0">
                  <li><span>Premier rendez-vous</span><strong>Offert</strong></li>
                  <li><span>Prestation standard</span><strong>À partir de 45 €</strong></li>
                  <li><span>Devis personnalisé</span><strong>Sur demande</strong></li>
                </ul>
                <small class="d-block mt-2">Un devis détaillé vous est toujours proposé avant intervention.</small>
              </div>
            </section>
          </div>
        </div>

        <section class="showcase-quote card mb-4">
          <div class="card-body"><div class="showcase-quote-stars" aria-label="5 étoiles sur 5">★★★★★</div><blockquote>« Une équipe à l’écoute, claire dans ses explications et irréprochable dans la réalisation. Je recommande sans hésiter. »</blockquote><div class="showcase-quote-author"><span class="showcase-avatar">ML</span><span><strong>Marie L.</strong><small>Cliente depuis 2022</small></span></div></div>
        </section>
        <section class="card mb-3">
          <div class="card-body">
            <div class="section-heading"><span class="showcase-section-kicker">À votre écoute</span><h2 class="h4">Passons vous voir</h2></div>
            <div class="row g-3 align-items-center">
              <div class="col-12 col-md-6"><p class="mb-2"><i class="ti ti-map-pin me-2" aria-hidden="true"></i>12 rue des Ateliers, 75011 Paris</p><p class="mb-2"><i class="ti ti-phone me-2" aria-hidden="true"></i><a href="tel:+33123456789">01 23 45 67 89</a></p><p class="mb-0"><i class="ti ti-mail me-2" aria-hidden="true"></i><a href="mailto:bonjour@example.fr">bonjour@example.fr</a></p></div>
              <div class="col-12 col-md-6"><h3 class="h6">Horaires d’ouverture</h3><ul class="showcase-hours list-unstyled mb-0"><li><span>Lundi – vendredi</span><span>09:00 – 18:00</span></li><li><span>Samedi</span><span>Sur rendez-vous</span></li><li><span>Dimanche</span><span>Fermé</span></li></ul></div>
            </div>
          </div>
        </section>
        <section class="showcase-final-cta"><span class="showcase-section-kicker">Un premier échange, sans engagement</span><h2>Votre projet mérite<br>une vraie conversation.</h2><a class="btn btn-primary btn-lg" href="contact.php">Prendre contact <i class="ti ti-arrow-up-right" aria-hidden="true"></i></a></section>
      </div>
    </main>
    <?php include __DIR__ . '/inc/common/internet-status.php'; ?>
    <?php include __DIR__ . '/inc/common/footer.php'; ?>
    <?php
    $scripts = ['swiperFirst' => true, 'network' => true, 'otp' => false];
    include __DIR__ . '/inc/common/scripts.php';
    ?>
  </body>
</html>
