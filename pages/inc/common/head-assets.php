    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Google+Sans:ital,opsz,wght@0,17..18,400..700;1,17..18,400..700&amp;display=swap" rel="stylesheet">
    <link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@500;600;700&amp;display=swap" rel="stylesheet">
    <link rel="icon" type="image/png" href="assets/img/icons/favicon-96x96.png" sizes="96x96" />
    <link rel="icon" type="image/svg+xml" href="assets/img/icons/favicon.svg" />
    <link rel="shortcut icon" href="assets/img/icons/favicon.ico" />
    <link rel="apple-touch-icon" sizes="180x180" href="assets/img/icons/apple-touch-icon.png" />
    <meta name="apple-mobile-web-app-title" content="L'art du meuble" />
    <link rel="stylesheet" href="assets/css/bootstrap.min.css">
    <link rel="stylesheet" href="assets/css/tabler-icons.min.css">
    <link rel="stylesheet" href="assets/css/animate.css">
    <link rel="stylesheet" href="assets/css/swiper-bundle.min.css">
    <link rel="stylesheet" href="assets/css/magnific-popup.css">
    <link rel="stylesheet" href="assets/css/nice-select.css">

    <?php
    // Ordre important : le thème de base (suha) d'abord, puis la couche de personnalisation (lart).
    // Dans chaque thème, un fichier par page ou fonctionnalité ; mode sombre et responsive sont rangés avec leur page.
    $cssThemes = [
        'suha' => ['base', 'layout', 'home', 'catalog', 'product', 'cart', 'checkout', 'blog', 'contact', 'info', 'legal', 'showcase', 'modes', 'footer', 'rtl'],
        'lart' => ['tokens', 'base', 'header', 'home', 'product-cards', 'product', 'home-sections', 'footer', 'motion'],
    ];
    foreach ($cssThemes as $cssTheme => $cssFiles) {
        foreach ($cssFiles as $cssFile) {
            $cssHref = "assets/css/themes/$cssTheme/$cssFile.css";
            echo '<link rel="stylesheet" href="' . $cssHref . '?v=' . filemtime(__DIR__ . '/../../' . $cssHref) . '">' . "\n    ";
        }
    }
    ?>

    <link rel="manifest" href="manifest.json">
