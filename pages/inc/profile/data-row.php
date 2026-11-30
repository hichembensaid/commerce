<div class="single-profile-data d-flex align-items-center justify-content-between<?= $profileDataGap ? ' gap-3' : '' ?>">
  <div class="title d-flex align-items-center"><i class="ti ti-<?= htmlspecialchars($profileRow['icon'], ENT_QUOTES, 'UTF-8') ?>"></i><span><?= htmlspecialchars($profileRow['label'], ENT_QUOTES, 'UTF-8') ?></span></div>
  <div class="data-content"><?= $profileRow['content'] ?></div>
</div>
