<?php
/**
 * Gabarit des pages d'information légale.
 * Attend $legal = [
 *   'title' => string, 'description' => string, 'updated' => string, 'intro' => string,
 *   'sections' => [['h' => string, 'p' => string[], 'ul' => string[]], ...],
 * ]. Le contenu est statique et de confiance : le HTML y est autorisé.
 */
$pageMeta = [
    'title' => $legal['title'] . ' | L\'art du meuble',
    'description' => $legal['description'],
];
?>
<!DOCTYPE html>
<html lang="fr">
  <?php include __DIR__ . '/../common/head.php'; ?>
  <body class="page-information page-privacy-policy page-legal">
    <!-- Preloader-->
    <?php include __DIR__ . '/../common/preloader.php'; ?>
    <!-- Header Area-->
    <?php
    $header = [
        'variant' => 'menu',
        'title' => $legal['title'],
        'back' => 'index.php',
        'backClass' => 'back-button',
    ];
    include __DIR__ . '/../common/header.php';
    ?>
    <?php include __DIR__ . '/../common/sidebar.php'; ?>
    <main class="page-content-wrapper">
      <div class="container">
        <article class="privacy-policy-wrapper legal-wrapper py-3">
          <h1 class="h5 text-uppercase"><?= htmlspecialchars($legal['title'], ENT_QUOTES, 'UTF-8') ?></h1>
          <p class="legal-updated">Dernière mise à jour : <?= htmlspecialchars($legal['updated'], ENT_QUOTES, 'UTF-8') ?></p>
          <?php if (!empty($legal['intro'])): ?><p><?= $legal['intro'] ?></p><?php endif; ?>
          <?php foreach ($legal['sections'] as $section): ?>
          <h2 class="h6"><?= htmlspecialchars($section['h'], ENT_QUOTES, 'UTF-8') ?></h2>
          <?php foreach ($section['p'] ?? [] as $paragraph): ?><p><?= $paragraph ?></p><?php endforeach; ?>
          <?php if (!empty($section['ul'])): ?>
          <ul>
            <?php foreach ($section['ul'] as $item): ?><li><?= $item ?></li><?php endforeach; ?>
          </ul>
          <?php endif; ?>
          <?php endforeach; ?>
        </article>
      </div>
    </main>
    <!-- Internet Connection Status-->
    <?php include __DIR__ . '/../common/internet-status.php'; ?>
    <!-- Footer Nav-->
    <?php include __DIR__ . '/../common/footer.php'; ?>
    <!-- All JavaScript Files-->
    <?php
    $scripts = [
        'swiperFirst' => true,
        'network' => true,
        'otp' => false,
    ];
    include __DIR__ . '/../common/scripts.php';
    ?>
  </body>
</html>
