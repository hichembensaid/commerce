<li class="single-user-review d-flex">
  <div class="user-thumbnail mt-0"><img src="assets/img/bg-img/<?= htmlspecialchars($blogComment['image'], ENT_QUOTES, 'UTF-8') ?>" alt=""></div>
  <div class="rating-comment">
    <p class="comment mb-0"><?= htmlspecialchars($blogComment['text'], ENT_NOQUOTES, 'UTF-8') ?></p><span class="name-date">Designing World - <?= htmlspecialchars($blogComment['date'], ENT_QUOTES, 'UTF-8') ?></span>
  </div>
</li>
