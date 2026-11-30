<div class="section-heading pt-3">
  <h6>Read by category</h6>
</div>
<div class="row g-2">
  <?php foreach ($blogData['categories'] as $blogCategory): ?>
  <!-- Single Catagory-->
  <div class="col-4">
    <div class="card blog-catagory-card">
      <div class="card-body"><a href="#"><i class="ti ti-<?= htmlspecialchars($blogCategory['icon'], ENT_QUOTES, 'UTF-8') ?>"></i><span class="d-block"><?= htmlspecialchars($blogCategory['label'], ENT_QUOTES, 'UTF-8') ?></span></a></div>
    </div>
  </div>
  <?php endforeach; ?>
</div>
