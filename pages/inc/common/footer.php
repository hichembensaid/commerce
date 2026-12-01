<footer class="site-footer" aria-label="Pied de page">
  <div class="container">
    <div class="site-footer-main">
      <div class="site-footer-intro">
        <a class="site-footer-brand" href="index.php" aria-label="L'art du meuble, accueil"><?php include __DIR__ . '/brand-logo.php'; ?></a>
        <p class="site-footer-tagline">Bien meubler, mieux vivre.</p>
        <p>Séjours, chambres à coucher, salles à manger, bureautique, cuisines et solutions de rangement en Tunisie.</p>
        <a class="site-footer-discover" href="catagory.php">Explorer la collection <i class="ti ti-arrow-right" aria-hidden="true"></i></a>
      </div>
      <nav class="site-footer-links" aria-label="Nos univers">
        <h2>Nos univers</h2>
        <ul>
          <li><a href="catagory.php?cat=salon">Séjours</a></li>
          <li><a href="catagory.php?cat=chambre">Chambres à coucher</a></li>
          <li><a href="catagory.php?cat=salle-a-manger">Salles à manger</a></li>
          <li><a href="catagory.php?cat=bureau">Bureautique</a></li>
          <li><a href="catagory.php">Cuisines</a></li>
          <li><a href="catagory.php">Rangement</a></li>
        </ul>
      </nav>
      <nav class="site-footer-links" aria-label="Boutique et compte">
        <h2>Boutique</h2>
        <ul>
          <li><a href="catagory.php">Collection</a></li>
          <li><a href="flash-sale.php">Ventes flash</a></li>
          <li><a href="blog-grid.php">Le journal</a></li>
          <li><a href="wishlist-list.php">Mes favoris</a></li>
          <li><a href="cart.php">Panier</a></li>
        </ul>
      </nav>
      <div class="site-footer-help">
        <h2>Nous contacter</h2>
        <ul class="site-footer-contact-list">
          <li><i class="ti ti-map-pin" aria-hidden="true"></i><address>Avenue Farhat Hached, Radès 2040, Tunisie</address></li>
          <li><i class="ti ti-phone" aria-hidden="true"></i><a href="tel:+21697603211">+216 97 603 211</a></li>
          <li><i class="ti ti-mail" aria-hidden="true"></i><a href="mailto:lart_du_meuble_rades@yahoo.fr">lart_du_meuble_rades@yahoo.fr</a></li>
          <li><i class="ti ti-clock" aria-hidden="true"></i><span>Lun–Sam, 9h00–18h00</span></li>
        </ul>
        <a class="site-footer-contact" href="contact.php"><i class="ti ti-message-circle" aria-hidden="true"></i>Nous écrire</a>
        <a class="site-footer-support" href="support.php">Centre d'aide <i class="ti ti-arrow-up-right" aria-hidden="true"></i></a>
      </div>
    </div>
    <div class="site-footer-bottom">
      <p>&copy; <?= date('Y') ?> L'art du meuble. Tous droits réservés.</p>
      <nav aria-label="Informations légales">
        <a href="about-us.php">À propos</a>
        <a href="terms.php">CGV</a>
        <a href="delivery-returns.php">Livraison et retours</a>
        <a href="warranty.php">Garantie</a>
        <a href="legal-notice.php">Mentions légales</a>
        <a href="privacy-policy.php">Confidentialité</a>
        <a href="support.php">FAQ</a>
      </nav>
    </div>
  </div>
</footer>
<p class="visually-hidden" data-commerce-status role="status" aria-live="polite"></p>
<div class="footer-nav-area" id="footerNav">
      <nav class="suha-footer-nav" aria-label="Navigation rapide">
        <ul class="h-100 d-flex align-items-center justify-content-between ps-0">
          <?php $footerPage = basename($_SERVER['SCRIPT_NAME'] ?? ''); ?>
          <?php foreach ([
              ['index.php', 'ti-home', 'Accueil'],
              ['catagory.php', 'ti-shopping-bag', 'Boutique'],
              ['cart.php', 'ti-basket', 'Panier'],
              ['wishlist-list.php', 'ti-heart', 'Favoris'],
              ['contact.php', 'ti-message', 'Contact'],
          ] as [$quickHref, $quickIcon, $quickLabel]): ?>
          <li><a href="<?= $quickHref ?>"<?= $footerPage === $quickHref ? ' aria-current="page"' : '' ?>><i class="ti <?= $quickIcon ?>" aria-hidden="true"></i><?= $quickLabel ?></a></li>
          <?php endforeach; ?>
        </ul>
      </nav>
    </div>