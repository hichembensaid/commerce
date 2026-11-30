<?php
$faqGroups = [
    'Commander' => [
        ['ti-shopping-cart-cog', 'Comment passer commande ?', 'Ajoutez les produits au panier, cliquez sur « Commander » puis remplissez le formulaire avec vos coordonnées. Aucun compte n\'est nécessaire. Nous vous appelons ensuite pour confirmer la commande.'],
        ['ti-phone-call', 'Ma commande est-elle ferme dès l\'envoi du formulaire ?', 'Non. Elle devient définitive après la confirmation par téléphone avec notre équipe. Pensez à renseigner un numéro joignable.'],
        ['ti-edit', 'Puis-je modifier ou annuler ma commande ?', 'Oui, avant la livraison : appelez-nous au +216 97 603 211 en indiquant votre numéro de commande.'],
        ['ti-package', 'Les produits sont-ils disponibles immédiatement ?', 'Certains sont en stock, d\'autres sont fabriqués ou commandés. La disponibilité et le délai vous sont confirmés lors de l\'appel.'],
    ],
    'Paiement et livraison' => [
        ['ti-cash', 'Comment payer ?', 'Uniquement en espèces, à la livraison, après vérification des produits. Il n\'y a aucun paiement en ligne.'],
        ['ti-truck-delivery', 'Livrez-vous partout en Tunisie ?', 'Oui, dans tous les gouvernorats. Les frais et le délai dépendent de votre zone et sont confirmés lors de l\'appel.'],
        ['ti-box', 'Que faire si le produit est abîmé à la livraison ?', 'Vérifiez le colis devant le livreur. En cas de dommage, refusez la livraison ou notez vos réserves, puis appelez-nous.'],
    ],
    'Retours et garantie' => [
        ['ti-arrow-back-up', 'Puis-je retourner un produit ?', 'Oui, dans les 10 jours suivant la réception, si le produit est dans son état d\'origine. Les meubles sur mesure ne sont pas retournables. Détails sur la page Livraison et retours.'],
        ['ti-shield-check', 'Mes meubles sont-ils garantis ?', 'Oui, contre les défauts de fabrication et les non-conformités. Détails sur la page Garantie et service après-vente.'],
    ],
];
$pageMeta = [
    'title' => 'Aide et questions fréquentes | L\'art du meuble',
    'description' => 'Réponses aux questions fréquentes : commande, paiement à la livraison, livraison, retours et garantie.',
];
?>
<!DOCTYPE html>
<html lang="fr">
  <?php include __DIR__ . '/inc/common/head.php'; ?>
  <body class="page-information page-support">
    <!-- Preloader-->
    <?php include __DIR__ . '/inc/common/preloader.php'; ?>
    <!-- Header Area-->
    <?php
    $header = [
        'variant' => 'menu',
        'title' => 'Aide et FAQ',
        'back' => 'index.php',
        'backClass' => 'back-button',
    ];
    include __DIR__ . '/inc/common/header.php';
    ?>
    <?php include __DIR__ . '/inc/common/sidebar.php'; ?>
    <main class="page-content-wrapper">
      <div class="container">
        <div class="support-wrapper py-3">
          <div class="card">
            <div class="card-body">
              <h1 class="faq-heading h4 text-center fw-bold mb-0">Comment pouvons-nous vous aider ?</h1>
            </div>
          </div>
          <?php $n = 0; foreach ($faqGroups as $groupTitle => $questions): $groupId = 'faqGroup' . (++$n); ?>
          <div class="accordian-area-wrapper mt-3">
            <div class="card accordian-card">
              <div class="card-body">
                <h2 class="accordian-title h5"><?= htmlspecialchars($groupTitle, ENT_QUOTES, 'UTF-8') ?></h2>
                <div class="accordion" id="<?= $groupId ?>">
                  <?php foreach ($questions as $i => [$icon, $question, $answer]): $itemId = $groupId . '-' . $i; ?>
                  <div class="accordian-header" id="<?= $itemId ?>-heading">
                    <button class="d-flex align-items-center justify-content-between w-100 collapsed btn" type="button" data-bs-toggle="collapse" data-bs-target="#<?= $itemId ?>" aria-expanded="false" aria-controls="<?= $itemId ?>"><span><i class="ti <?= $icon ?>" aria-hidden="true"></i><?= htmlspecialchars($question, ENT_QUOTES, 'UTF-8') ?></span><i class="ti ti-arrow-down" aria-hidden="true"></i></button>
                  </div>
                  <div class="collapse" id="<?= $itemId ?>" aria-labelledby="<?= $itemId ?>-heading" data-bs-parent="#<?= $groupId ?>">
                    <p><?= htmlspecialchars($answer, ENT_QUOTES, 'UTF-8') ?></p>
                  </div>
                  <?php endforeach; ?>
                </div>
              </div>
            </div>
          </div>
          <?php endforeach; ?>
          <div class="card mt-3">
            <div class="card-body text-center">
              <h2 class="h6">Vous ne trouvez pas votre réponse ?</h2>
              <p class="mb-3">Appelez-nous au <a href="tel:+21697603211">+216 97 603 211</a> (lun–sam, 9h00–18h00) ou écrivez-nous.</p>
              <a class="btn btn-primary" href="contact.php"><i class="ti ti-message-circle" aria-hidden="true"></i>Nous contacter</a>
            </div>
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
