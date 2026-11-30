<!DOCTYPE html>
<html lang="fr">
  <?php
  $pageMeta = [
      'title' => 'Commande enregistrée | L\'art du meuble',
      'description' => 'Merci pour votre commande. Nous vous appellerons très prochainement pour la confirmer.',
  ];
  include __DIR__ . '/inc/common/head.php';
  ?>
  <body class="page-information page-contact page-checkout page-content-wide">
    <!-- Preloader-->
    <?php include __DIR__ . '/inc/common/preloader.php'; ?>
    <!-- Header Area-->
    <?php
    $header = [
        'variant' => 'menu',
        'title' => 'Commande enregistrée',
        'back' => 'index.php',
        'backClass' => 'back-button',
    ];
    include __DIR__ . '/inc/common/header.php';
    ?>
    <?php include __DIR__ . '/inc/common/sidebar.php'; ?>
    <main class="page-content-wrapper page-contact-content py-3" data-order-confirmation>
      <div class="container">
        <div data-order-found hidden>
          <div class="contact-page-heading">
            <span class="contact-eyebrow"><i class="ti ti-circle-check" aria-hidden="true"></i> Commande enregistrée</span>
            <h1>Merci pour votre commande !</h1>
            <p>Nous vous appellerons très prochainement au <strong data-order-field="phone"></strong> pour confirmer votre commande et convenir de la livraison. Le paiement se fait en espèces à la réception.</p>
          </div>
          <div class="contact-page-grid">
            <section class="card contact-form-card" aria-labelledby="orderRecapTitle">
              <div class="card-body">
                <div class="contact-card-heading"><span class="contact-card-icon"><i class="ti ti-receipt" aria-hidden="true"></i></span><div><h2 id="orderRecapTitle">Commande <span data-order-field="id"></span></h2><p data-order-field="date"></p></div></div>
                <ul class="checkout-lines checkout-order-items ps-0" data-order-items></ul>
                <div class="checkout-totals">
                  <div class="d-flex justify-content-between"><span>Livraison</span><span>Confirmée lors de l'appel</span></div>
                  <div class="d-flex justify-content-between checkout-total-row"><span>Total</span><strong data-order-field="total"></strong></div>
                </div>
                <p class="checkout-cod-note mb-0"><i class="ti ti-cash" aria-hidden="true"></i> À payer en espèces à la livraison.</p>
              </div>
            </section>
            <aside class="contact-side-column">
              <section class="card contact-details-card" aria-labelledby="orderDeliveryTitle">
                <div class="card-body">
                  <span class="contact-side-kicker">Livraison</span>
                  <h2 id="orderDeliveryTitle">Vos informations</h2>
                  <dl class="order-info-list mb-0">
                    <dt>Nom</dt><dd data-order-field="name"></dd>
                    <dt>Téléphone</dt><dd data-order-field="phone"></dd>
                    <dt>Adresse</dt><dd data-order-field="address"></dd>
                    <dt>Remarque</dt><dd data-order-field="note"></dd>
                  </dl>
                  <p class="checkout-cod-note mt-3 mb-0">Une erreur ? Appelez-nous au <a href="tel:+21697603211">+216 97 603 211</a> en indiquant votre numéro de commande.</p>
                  <a class="btn btn-primary w-100 mt-3" href="shop-grid.php"><i class="ti ti-shopping-bag" aria-hidden="true"></i>Continuer mes achats</a>
                </div>
              </section>
            </aside>
          </div>
        </div>
        <div class="contact-page-heading" data-order-missing hidden>
          <span class="contact-eyebrow"><i class="ti ti-info-circle" aria-hidden="true"></i> Aucune commande</span>
          <h1>Aucune commande récente</h1>
          <p>Nous n'avons pas trouvé de commande à afficher sur cet appareil. Si vous venez de commander, nous vous appellerons pour la confirmer.</p>
          <a class="btn btn-primary mt-2" href="shop-grid.php"><i class="ti ti-shopping-bag" aria-hidden="true"></i>Parcourir la boutique</a>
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
