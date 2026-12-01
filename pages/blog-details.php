<?php
require_once __DIR__ . '/inc/blog/article.php';

$articles = blog_load_json('blogs.json');
$categoriesById = [];
foreach (blog_load_json('blog-categories.json') as $categoryItem) {
    $categoriesById[$categoryItem['id'] ?? ''] = $categoryItem;
}
$slug = isset($_GET['slug']) && is_string($_GET['slug']) ? $_GET['slug'] : null;
$article = blog_find_article($articles, $slug);
if ($article === null) {
    http_response_code(404);
    include __DIR__ . '/404.php';
    return;
}

$postCategory = $categoriesById[$article['categoryId'] ?? ''] ?? null;
$categoryUrl = $postCategory ? 'blog-grid.php?category=' . rawurlencode($postCategory['slug'] ?? '') : 'blog-grid.php';
$heroUrl = blog_media_url($article['image'] ?? '');
$gallery = array_values(array_filter(array_map('blog_media_url', is_array($article['images'] ?? null) ? $article['images'] : [])));
$tags = array_values(array_filter(is_array($article['tags'] ?? null) ? $article['tags'] : [], 'is_string'));
[$dateIso, $dateLabel] = blog_date($article['publishedDate'] ?? null);
$readingTime = (int)($article['readingTime'] ?? 0);
$author = trim((string)($article['authorName'] ?? ''));
$related = array_slice(array_filter($articles, fn ($other) => ($other['slug'] ?? '') !== ($article['slug'] ?? '')
    && ($other['categoryId'] ?? null) === ($article['categoryId'] ?? null)), 0, 3);
?>
<!DOCTYPE html>
<html lang="fr">
  <?php include __DIR__ . '/inc/common/head-article.php'; ?>
  <body class="page-blog-details">
    <!-- Preloader-->
    <?php include __DIR__ . '/inc/common/preloader.php'; ?>
    <!-- Header Area-->
    <?php
    $header = [
        'variant' => 'menu',
        'title' => 'Détails du blog',
        'crumb' => $article['title'],
        'crumbExtra' => $postCategory ? [[$postCategory['name'], $categoryUrl]] : [],
        'back' => 'blog-grid.php',
        'backClass' => 'back-button',
    ];
    include __DIR__ . '/inc/common/header.php';
    ?>
    <?php include __DIR__ . '/inc/common/sidebar.php'; ?>
    <main class="page-content-wrapper">
      <article class="blog-article" itemscope itemtype="https://schema.org/Article">
        <header class="blog-article-header">
          <div class="container">
            <?php if ($postCategory): ?>
            <a class="blog-article-category" href="<?= blog_e($categoryUrl) ?>" itemprop="articleSection"><?= blog_e($postCategory['name']) ?></a>
            <?php endif; ?>
            <h1 class="blog-article-title" itemprop="headline"><?= blog_e($article['title']) ?></h1>
            <?php if (!empty($article['excerpt'])): ?>
            <p class="blog-article-excerpt" itemprop="description"><?= blog_e($article['excerpt']) ?></p>
            <?php endif; ?>
            <ul class="blog-article-meta">
              <?php if ($author !== ''): ?>
              <li><i class="ti ti-user" aria-hidden="true"></i><span class="visually-hidden">Auteur : </span><span itemprop="author"><?= blog_e($author) ?></span></li>
              <?php endif; ?>
              <?php if ($dateLabel !== ''): ?>
              <li><i class="ti ti-calendar" aria-hidden="true"></i><span class="visually-hidden">Publié le </span><time datetime="<?= blog_e($dateIso) ?>" itemprop="datePublished"><?= blog_e($dateLabel) ?></time></li>
              <?php endif; ?>
              <?php if ($readingTime > 0): ?>
              <li><i class="ti ti-clock" aria-hidden="true"></i><?= $readingTime ?> min de lecture</li>
              <?php endif; ?>
            </ul>
          </div>
        </header>
        <?php if ($heroUrl !== ''): ?>
        <div class="container">
          <figure class="blog-article-hero">
            <img src="<?= blog_e($heroUrl) ?>" alt="<?= blog_e($article['title']) ?>" itemprop="image" fetchpriority="high">
            <a class="blog-article-bookmark" href="#" aria-label="Enregistrer l'article"><i class="ti ti-bookmark" aria-hidden="true"></i></a>
          </figure>
        </div>
        <?php endif; ?>
        <div class="container">
          <div class="blog-article-body" itemprop="articleBody">
            <?= blog_blocks(is_array($article['content'] ?? null) ? $article['content'] : []) ?>
          </div>
          <?php if ($gallery): ?>
          <section class="blog-article-gallery" aria-labelledby="article-gallery">
            <h2 id="article-gallery">Galerie</h2>
            <ul>
              <?php foreach ($gallery as $index => $galleryUrl): ?>
              <li><img src="<?= blog_e($galleryUrl) ?>" alt="<?= blog_e($article['title'] . ' – photo ' . ($index + 1)) ?>" loading="lazy"></li>
              <?php endforeach; ?>
            </ul>
          </section>
          <?php endif; ?>
          <?php if ($tags || $postCategory): ?>
          <footer class="blog-article-footer">
            <?php if ($tags): ?>
            <ul class="blog-article-tags" aria-label="Tags">
              <?php foreach ($tags as $tag): ?>
              <li itemprop="keywords"><?= blog_e($tag) ?></li>
              <?php endforeach; ?>
            </ul>
            <?php endif; ?>
            <?php if ($postCategory): ?>
            <a class="btn btn-primary btn-sm" href="<?= blog_e($categoryUrl) ?>">Voir la catégorie <?= blog_e($postCategory['name']) ?></a>
            <?php endif; ?>
          </footer>
          <?php endif; ?>
        </div>
      </article>
      <?php if ($related): ?>
      <section class="blog-related" aria-labelledby="related-reading">
        <div class="container">
          <h2 id="related-reading">Articles associés</h2>
          <ul class="blog-related-list">
            <?php foreach ($related as $relatedArticle): ?>
            <?php $relatedImage = blog_media_url($relatedArticle['image'] ?? ''); ?>
            <li>
              <a href="blog-details.php?slug=<?= rawurlencode($relatedArticle['slug'] ?? '') ?>">
                <?php if ($relatedImage !== ''): ?>
                <img src="<?= blog_e($relatedImage) ?>" alt="" loading="lazy">
                <?php endif; ?>
                <span class="blog-related-title"><?= blog_e($relatedArticle['title'] ?? '') ?></span>
                <?php if (!empty($relatedArticle['readingTime'])): ?>
                <span class="blog-related-meta"><?= (int)$relatedArticle['readingTime'] ?> min de lecture</span>
                <?php endif; ?>
              </a>
            </li>
            <?php endforeach; ?>
          </ul>
        </div>
      </section>
      <?php endif; ?>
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