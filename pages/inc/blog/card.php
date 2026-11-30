<?php $blogCard = $blogPost[$blogLayout]; ?>
<!-- Single Blog Card-->
<div class="blog-post-column <?= $blogLayout === 'list' ? 'col-12 col-md-6' : 'col-6 col-md-4 col-lg-3' ?>">
  <div class="card blog-card<?= $blogLayout === 'list' ? ' list-card' : '' ?>">
    <!-- Post Image-->
    <div class="post-img"><img src="assets/img/bg-img/<?= htmlspecialchars($blogCard['image'], ENT_QUOTES, 'UTF-8') ?>" alt="<?= htmlspecialchars($blogPost['title'], ENT_QUOTES, 'UTF-8') ?>"></div>
    <!-- Post Bookmark--><a class="post-bookmark" href="#"><i class="ti ti-bookmark"></i></a>
    <?php if ($blogLayout === 'list'): ?>
    <?php include __DIR__ . '/read-more.php'; ?>
    <?php endif; ?>
    <!-- Post Content-->
    <div class="post-content">
      <div class="bg-shapes">
        <div class="circle1"></div>
        <div class="circle2"></div>
        <div class="circle3"></div>
        <div class="circle4"></div>
      </div>
      <p class="post-catagory d-block"><?= htmlspecialchars($blogPost['category'], ENT_QUOTES, 'UTF-8') ?></p>
      <h2 class="h6 post-title"><a href="blog-details.php"><?= htmlspecialchars($blogPost['title'], ENT_QUOTES, 'UTF-8') ?></a></h2>
      <!-- Post Meta-->
      <div class="post-meta d-flex align-items-center justify-content-between flex-wrap<?= $blogLayout === 'grid' ? ' mb-2' : '' ?>"><a href="#"><i class="ti ti-user"></i><?= htmlspecialchars($blogCard['author'], ENT_QUOTES, 'UTF-8') ?></a><span><i class="ti ti-clock"></i><?= $blogCard['minutes'] ?> min</span></div>
      <?php if ($blogLayout === 'grid'): ?>
      <?php include __DIR__ . '/read-more.php'; ?>
      <?php endif; ?>
    </div>
  </div>
</div>
