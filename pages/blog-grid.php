<!DOCTYPE html>
<html lang="fr">
  <?php include __DIR__ . '/inc/common/head.php'; ?>
  <body class="page-blog-grid">
    <!-- Preloader-->
    <?php include __DIR__ . '/inc/common/preloader.php'; ?>
    <!-- Header Area-->
    <?php
    $header = [
        'variant' => 'menu',
        'title' => 'Blog',
        'back' => 'index.php',
        'backClass' => 'back-button',
    ];
    include __DIR__ . '/inc/common/header.php';
    ?>
    <?php include __DIR__ . '/inc/common/sidebar.php'; ?>
    <main class="page-content-wrapper">
      <!-- Blog Wrapper-->
      <div class="blog-wrapper py-3">
        <div class="container">
          <?php
          $blogLayout = 'grid';
          $blogData = include __DIR__ . '/data/blog.php';
          include __DIR__ . '/inc/blog/listing-heading.php';
          ?>
          <div class="row g-2 blog-posts">
            <?php foreach ($blogData['posts'] as $blogPost): ?>
            <?php include __DIR__ . '/inc/blog/card.php'; ?>
            <?php endforeach; ?>
          </div>
          <?php include __DIR__ . '/inc/blog/categories.php'; ?>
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