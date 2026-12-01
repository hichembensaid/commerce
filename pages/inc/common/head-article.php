<?php
$headTitle = !empty($article['metaTitle']) ? $article['metaTitle'] : (!empty($article['title']) ? $article['title'] . " | L'art du meuble" : "Blog | L'art du meuble");
$headDescription = $article['metaDescription'] ?? $article['excerpt'] ?? '';
$headImage = function_exists('blog_media_url') && !empty($article['image']) ? blog_media_url($article['image']) : '';
?>
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
    <?php if ($headDescription !== ''): ?>
    <meta name="description" content="<?= htmlspecialchars($headDescription, ENT_QUOTES, 'UTF-8') ?>">
    <?php endif; ?>
    <meta name="robots" content="index, follow">
    <link rel="canonical" href="<?= 'https://' . ($_SERVER['HTTP_HOST'] ?? 'example.com') . htmlspecialchars($_SERVER['REQUEST_URI'] ?? '/', ENT_QUOTES, 'UTF-8') ?>">
    <meta name="theme-color" content="#5A3E2B">
    <meta property="og:type" content="article">
    <meta property="og:site_name" content="L'art du meuble">
    <meta property="og:title" content="<?= htmlspecialchars($headTitle, ENT_QUOTES, 'UTF-8') ?>">
    <?php if ($headDescription !== ''): ?>
    <meta property="og:description" content="<?= htmlspecialchars($headDescription, ENT_QUOTES, 'UTF-8') ?>">
    <?php endif; ?>
    <?php if ($headImage !== ''): ?>
    <meta property="og:image" content="<?= htmlspecialchars($headImage, ENT_QUOTES, 'UTF-8') ?>">
    <?php endif; ?>
    <meta name="twitter:card" content="<?= $headImage !== '' ? 'summary_large_image' : 'summary' ?>">
    <title><?= htmlspecialchars($headTitle, ENT_QUOTES, 'UTF-8') ?></title>
    <?php include __DIR__ . '/head-assets.php'; ?>
</head>