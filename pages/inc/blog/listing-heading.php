<div class="section-heading d-flex align-items-center justify-content-between">
  <h6>Blog <?= $blogLayout === 'grid' ? 'Grille' : 'Liste' ?></h6>
  <!-- Layout Options-->
  <?php
  $layoutOptions = [
      'grid' => 'blog-grid.php',
      'list' => 'blog-list.php',
      'active' => $blogLayout,
  ];
  include __DIR__ . '/../catalog/layout-options.php';
  ?>
</div>
