<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
    <meta name="description" content="<?= htmlspecialchars($pageMeta['description'] ?? "Découvrez notre collection exclusive de meubles de qualité en Tunisie. Salles à manger, salons, chambres, bureaux et accessoires. Livraison partout en Tunisie.", ENT_QUOTES, 'UTF-8') ?>">
    <meta name="robots" content="index, follow">
    <link rel="canonical" href="<?= 'https://' . ($_SERVER['HTTP_HOST'] ?? 'example.com') . htmlspecialchars($_SERVER['REQUEST_URI'] ?? '/', ENT_QUOTES, 'UTF-8') ?>">
    <meta name="theme-color" content="#5A3E2B">
    <meta name="mobile-web-app-capable" content="yes">
    <meta name="apple-mobile-web-app-capable" content="yes">
    <meta name="apple-mobile-web-app-status-bar-style" content="black">
    <meta property="og:type" content="website">
    <meta property="og:site_name" content="L'art du meuble">
    <meta property="og:title" content="<?= htmlspecialchars($pageMeta['title'] ?? 'L\'art du meuble | Meubles de Qualité en Tunisie', ENT_QUOTES, 'UTF-8') ?>">
    <meta property="og:description" content="<?= htmlspecialchars($pageMeta['description'] ?? "Découvrez notre collection exclusive de meubles de qualité en Tunisie. Salles à manger, salons, chambres, bureaux et accessoires.", ENT_QUOTES, 'UTF-8') ?>">
    <meta name="twitter:card" content="summary">
    <title><?= htmlspecialchars($pageMeta['title'] ?? 'L\'art du meuble | Meubles de Qualité en Tunisie', ENT_QUOTES, 'UTF-8') ?></title>
    <?php include __DIR__ . '/head-assets.php'; ?>
  </head>
