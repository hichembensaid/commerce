<!DOCTYPE html>
<html lang="fr">
  <?php
  $pageMeta = [
      'title' => 'Finaliser ma commande | L\'art du meuble',
      'description' => 'Renseignez vos coordonnées pour passer commande. Paiement à la livraison : nous vous appelons pour confirmer votre commande.',
  ];
  $governorates = ['Ariana', 'Béja', 'Ben Arous', 'Bizerte', 'Gabès', 'Gafsa', 'Jendouba', 'Kairouan', 'Kasserine', 'Kébili', 'Le Kef', 'Mahdia', 'La Manouba', 'Médenine', 'Monastir', 'Nabeul', 'Sfax', 'Sidi Bouzid', 'Siliana', 'Sousse', 'Tataouine', 'Tozeur', 'Tunis', 'Zaghouan'];
  include __DIR__ . '/inc/common/head.php';
  ?>
  <body class="page-information page-contact page-checkout page-content-wide">
    <!-- Preloader-->
    <?php include __DIR__ . '/inc/common/preloader.php'; ?>
    <!-- Header Area-->
    <?php
    $header = [
        'variant' => 'menu',
        'title' => 'Finaliser ma commande',
        'back' => 'cart.php',
        'backClass' => 'back-button',
    ];
    include __DIR__ . '/inc/common/header.php';
    ?>
    <?php include __DIR__ . '/inc/common/sidebar.php'; ?>
    <main class="page-content-wrapper page-contact-content py-3">
      <div class="container">
        <div class="contact-page-heading">
          <span class="contact-eyebrow"><i class="ti ti-truck-delivery" aria-hidden="true"></i> Paiement à la livraison</span>
          <h1>Finaliser ma commande</h1>
          <p>Renseignez vos coordonnées. Nous vous appellerons pour confirmer la commande et convenir de la livraison. Vous ne payez qu'à la réception.</p>
        </div>
        <div class="contact-page-grid">
          <section class="card contact-form-card" aria-labelledby="orderFormTitle">
            <div class="card-body">
              <div class="contact-card-heading"><span class="contact-card-icon"><i class="ti ti-address-book" aria-hidden="true"></i></span><div><h2 id="orderFormTitle">Vos coordonnées</h2><p>Les champs marqués d'une <span aria-hidden="true">*</span> sont obligatoires.</p></div></div>
              <div class="contact-form">
                <form id="orderForm" action="#" method="post" data-order-form data-order-endpoint="">
                  <div class="form-group mb-3"><label for="orderName">Nom et prénom <span aria-hidden="true">*</span></label><input class="form-control" id="orderName" name="fullName" type="text" autocomplete="name" maxlength="100" placeholder="Ex : Mohamed Ben Ali" required></div>
                  <div class="form-group mb-3"><label for="orderPhone">Téléphone <span aria-hidden="true">*</span></label><input class="form-control" id="orderPhone" name="phone" type="tel" inputmode="tel" autocomplete="tel" pattern="^(?:(?:\+|00)216 ?)?[0-9]{2} ?[0-9]{3} ?[0-9]{3}$" title="Numéro tunisien à 8 chiffres, ex : 97 603 211" placeholder="Ex : 97 603 211" required></div>
                  <div class="form-group mb-3"><label for="orderEmail">Adresse email <span>(facultatif)</span></label><input class="form-control" id="orderEmail" name="email" type="email" autocomplete="email" maxlength="120" placeholder="vous@exemple.com"></div>
                  <div class="form-group mb-3"><label for="orderGovernorate">Gouvernorat <span aria-hidden="true">*</span></label><select class="form-select w-100" id="orderGovernorate" name="governorate" autocomplete="address-level1" required>
                    <option value="">Choisir un gouvernorat</option>
                    <?php foreach ($governorates as $governorate): ?>
                    <option value="<?= htmlspecialchars($governorate, ENT_QUOTES, 'UTF-8') ?>"><?= htmlspecialchars($governorate, ENT_QUOTES, 'UTF-8') ?></option>
                    <?php endforeach; ?>
                  </select></div>
                  <div class="form-group mb-3"><label for="orderCity">Ville / délégation <span aria-hidden="true">*</span></label><input class="form-control" id="orderCity" name="city" type="text" autocomplete="address-level2" maxlength="80" required></div>
                  <div class="form-group mb-3"><label for="orderAddress">Adresse de livraison <span aria-hidden="true">*</span></label><textarea class="form-control" id="orderAddress" name="address" rows="3" autocomplete="street-address" maxlength="250" placeholder="Rue, numéro, immeuble, étage, point de repère…" required></textarea></div>
                  <div class="form-group mb-3"><label for="orderNote">Remarque <span>(facultatif)</span></label><textarea class="form-control" id="orderNote" name="note" rows="2" maxlength="500" placeholder="Horaires pour vous joindre, étage sans ascenseur…"></textarea></div>
                  <div class="form-check mb-3"><input class="form-check-input" id="orderTerms" name="terms" type="checkbox" required><label class="form-check-label" for="orderTerms">J'ai lu et j'accepte les <a href="terms.php" target="_blank" rel="noopener">conditions générales de vente</a> <span aria-hidden="true">*</span></label></div>
                  <button class="btn btn-primary btn-lg w-100" type="submit" data-order-submit>Confirmer la commande<i class="ti ti-check" aria-hidden="true"></i></button>
                  <p class="contact-demo-notice mt-3 mb-0" data-commerce-status role="status" aria-live="polite"></p>
                </form>
                <p class="contact-privacy-note"><i class="ti ti-lock" aria-hidden="true"></i> Vos informations ne servent qu'à traiter votre commande. <a href="privacy-policy.php">Politique de confidentialité</a></p>
              </div>
            </div>
          </section>
          <aside class="contact-side-column">
            <section class="card contact-details-card checkout-summary-card" aria-labelledby="orderSummaryTitle">
              <div class="card-body">
                <span class="contact-side-kicker">Votre panier</span>
                <h2 id="orderSummaryTitle">Récapitulatif</h2>
                <ul class="checkout-lines ps-0" data-checkout-items></ul>
                <p class="cart-empty-message text-center py-3 mb-0" data-checkout-empty hidden>Votre panier est vide. <a href="shop-grid.php">Parcourir la boutique</a>.</p>
                <div class="checkout-totals">
                  <div class="d-flex justify-content-between"><span>Sous-total</span><strong data-cart-subtotal>0,00 DT</strong></div>
                  <div class="d-flex justify-content-between"><span>Livraison</span><span>Confirmée lors de l'appel</span></div>
                  <div class="d-flex justify-content-between checkout-total-row"><span>Total</span><strong data-cart-total>0,00 DT</strong></div>
                </div>
                <p class="checkout-cod-note mb-0"><i class="ti ti-cash" aria-hidden="true"></i> Paiement en espèces à la livraison. Aucun paiement en ligne.</p>
                <a class="btn btn-outline-primary w-100 mt-3" href="cart.php"><i class="ti ti-edit" aria-hidden="true"></i>Modifier le panier</a>
              </div>
            </section>
          </aside>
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
