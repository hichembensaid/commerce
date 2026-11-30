<!DOCTYPE html>
<html lang="fr">
  <?php
  $pageMeta = [
      'title' => 'Contact L\'art du meuble - Radès',
      'description' => 'Contactez L\'art du meuble à Radès pour toute question sur vos commandes de mobilier. Avenue Farhat Hached, Radès 2040.',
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
        'title' => 'Contact',
        'back' => 'index.php',
        'backClass' => 'back-button',
    ];
    include __DIR__ . '/inc/common/header.php';
    ?>
    <?php include __DIR__ . '/inc/common/sidebar.php'; ?>
    <main class="page-content-wrapper page-contact-content py-3">
      <div class="container">
        <div class="contact-page-heading">
          <span class="contact-eyebrow"><i class="ti ti-message-circle-2" aria-hidden="true"></i> Service client L'art du meuble</span>
          <h1>Comment pouvons-nous vous aider ?</h1>
          <p>Envoyez-nous un message et notre équipe de support vous répondra dans les plus brefs délais.</p>
        </div>
        <div class="contact-page-grid">
          <section class="card contact-form-card" aria-labelledby="contactFormTitle">
            <div class="card-body">
              <div class="contact-card-heading"><span class="contact-card-icon"><i class="ti ti-send" aria-hidden="true"></i></span><div><h2 id="contactFormTitle">Envoyez-nous un message</h2><p>Les champs marqués d'une <span aria-hidden="true">*</span> sont obligatoires.</p></div></div>
              <div class="contact-form">
                <form id="contactForm" action="#" method="post">
                  <div class="form-group mb-3"><label for="username">Votre nom <span aria-hidden="true">*</span></label><input class="form-control" id="username" name="name" type="text" autocomplete="name" placeholder="Ex: Jean Dupont" required></div>
                  <div class="form-group mb-3"><label for="email">Adresse email <span aria-hidden="true">*</span></label><input class="form-control" id="email" name="email" type="email" autocomplete="email" placeholder="vous@exemple.com" required></div>
                  <div class="form-group mb-3"><label for="topicSelect">Comment pouvons-nous vous aider ? <span aria-hidden="true">*</span></label><select class="form-select w-100" id="topicSelect" name="topic" required>
                    <option value="">Choisir un sujet</option>
                    <option value="order">Commande et livraison</option>
                    <option value="account">Compte et profil</option>
                    <option value="seller">Vendre sur L'art du meuble</option>
                    <option value="payment">Paiement et remboursements</option>
                    <option value="other">Autre chose</option>
                  </select></div>
                  <div class="form-group mb-3"><label for="contactUrl">Lien de commande ou de page <span>(facultatif)</span></label><input class="form-control" id="contactUrl" name="url" type="url" inputmode="url" placeholder="https://exemple.com"></div>
                  <div class="form-group mb-3"><label for="message">Votre message <span aria-hidden="true">*</span></label><textarea class="form-control" id="message" name="message" rows="5" placeholder="Dites-nous en plus pour que nous puissions vous aider..." required></textarea></div>
                  <button class="btn btn-primary btn-lg w-100" type="submit">Envoyer le message<i class="ti ti-arrow-up-right" aria-hidden="true"></i></button>
                  <p id="contactNotice" class="contact-demo-notice mt-3 mb-0" role="status" aria-live="polite"></p>
                </form>
                <p class="contact-privacy-note"><i class="ti ti-lock" aria-hidden="true"></i> Vos informations ne sont utilisées que pour répondre à votre demande.</p>
              </div>
            </div>
          </section>
          <aside class="contact-side-column">
            <section class="card contact-details-card" aria-labelledby="contactDetailsTitle">
              <div class="card-body">
                <span class="contact-side-kicker">Nous sommes là pour vous</span>
                <h2 id="contactDetailsTitle">Venez nous rendre visite</h2>
                <p>Choisissez le moyen qui vous convient le mieux pour nous contacter.</p>
                <a class="contact-channel" href="mailto:lart_du_meuble_rades@yahoo.fr"><span><i class="ti ti-mail" aria-hidden="true"></i></span><span><small>Nous envoyer un email</small><strong>lart_du_meuble_rades@yahoo.fr</strong></span><i class="ti ti-arrow-up-right" aria-hidden="true"></i></a>
                <a class="contact-channel" href="tel:+21697603211"><span><i class="ti ti-phone" aria-hidden="true"></i></span><span><small>Nous appeler</small><strong>+216 97 603 211</strong></span><i class="ti ti-arrow-up-right" aria-hidden="true"></i></a>
                <a class="contact-channel" href="fax:+21697603211"><span><i class="ti ti-printer" aria-hidden="true"></i></span><span><small>Fax</small><strong>+216 97 603 211</strong></span><i class="ti ti-arrow-up-right" aria-hidden="true"></i></a>
                <div class="contact-address">
                  <i class="ti ti-map-pin" aria-hidden="true"></i>
                  <address>
                    <strong>L'art du meuble Radès</strong><br>
                    Avenue Farhat Hached<br>
                    (près ISET Radès, café Bir Tarraz)<br>
                    Radès 2040, Tunisie
                  </address>
                </div>
                <div class="contact-hours"><i class="ti ti-clock" aria-hidden="true"></i><span><strong>Heures d'ouverture</strong><small>Lun–Sam, 9h00–18h00</small></span></div>
              </div>
            </section>
            <section class="contact-map-card" aria-label="L'art du meuble location in Radès">
              <div class="google-maps-wrap">
                <iframe title="Carte de L'art du meuble à Radès, Tunisie" src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3194.563183367634!2d10.266567315000002!3d36.80249197992208!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x12e2b4e1a2d2a2a2%3A0x2a2a2a2a2a2a2a2a!2sRad%C3%A8s%2C%20Tunisie!5e0!3m2!1sfr!2stn!4v1630000000000!5m2!1sfr!2stn" allowfullscreen loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe>
              </div>
              <div class="contact-map-caption"><i class="ti ti-map-pin" aria-hidden="true"></i><span><strong>L'art du meuble Radès</strong><small>Avenue Farhat Hached, Radès 2040</small></span></div>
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
    <script>
      document.getElementById('contactForm')?.addEventListener('submit', event => {
        event.preventDefault();
        document.getElementById('contactNotice').textContent = 'Merci pour votre message ! Notre équipe vous répondra dans les plus brefs délais.';
      });
    </script>
  </body>
</html>