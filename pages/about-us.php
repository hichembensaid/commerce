<!DOCTYPE html>
<html lang="fr">
  <?php include __DIR__ . '/inc/common/head.php'; ?>
  <body class="page-information page-about-us">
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
    <div class="page-content-wrapper py-3">
      <div class="container">
        <div class="card">
          <div class="card-body">
            <div class="about-content-wrap"><img class="mb-3" src="assets/img/bg-img/12.png" alt="">
              <h5>Nous sommes là pour tous vos besoins. Ensemble, rendons le monde plus sûr. Restez chez vous, restez en sécurité.</h5>
              <p>Un template de boutique e-commerce polyvalent. Il est très bien conçu avec des fonctionnalités modernes et codé avec les dernières technologies.</p>
              <p>Il s'affiche parfaitement sur tous les appareils : smartphones, tablettes, ordinateurs portables et fixes.</p>
              <ul class="mb-3 ps-3">
                <li><i class="ti ti-check me-1"></i>Template e-commerce mobile polyvalent.</li>
                <li><i class="ti ti-check me-1"></i>Bien conçu avec des fonctionnalités modernes.</li>
                <li><i class="ti ti-check me-1"></i>Codé avec les dernières technologies.</li>
              </ul>
              <p>Il s'affiche parfaitement sur tous les appareils : smartphones, tablettes, ordinateurs portables et fixes.</p>
              <div class="row g-2">
                <div class="col-6"><img class="mb-3 rounded" src="assets/img/bg-img/12.jpg" alt=""></div>
                <div class="col-6"><img class="mb-3 rounded" src="assets/img/bg-img/16.jpg" alt=""></div>
              </div>
              <p>Un template de boutique e-commerce polyvalent. Il est très bien conçu avec des fonctionnalités modernes et codé avec les dernières technologies.</p>
              <p>Il s'affiche parfaitement sur tous les appareils : smartphones, tablettes, ordinateurs portables et fixes.</p>
              <h6>Aide aux auteurs</h6>
              <p>Nous sommes là pour vous aider à créer votre boutique en ligne. N'hésitez pas à nous contacter pour toute question.</p>
              <h6>Aide aux acheteurs</h6>
              <p>Notre équipe est disponible pour vous accompagner dans vos achats. Nous vous garantissons une expérience d'achat sécurisée et agréable.</p>
              <div class="contact-btn-wrap text-center">
                <p class="mb-2">Pour plus d'informations, soumettez une demande.</p><a class="btn btn-primary btn-lg w-100" href="contact.php"><i class="ti ti-mail"></i>Nous contacter</a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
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