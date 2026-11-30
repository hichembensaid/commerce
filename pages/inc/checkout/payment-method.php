<!-- Single Payment Method-->
<div class="col-6 col-md-5">
  <div class="single-payment-method"><a class="<?= htmlspecialchars($paymentMethod['class'], ENT_QUOTES, 'UTF-8') ?>" href="<?= htmlspecialchars($paymentMethod['href'], ENT_QUOTES, 'UTF-8') ?>"><i class="ti ti-<?= htmlspecialchars($paymentMethod['icon'], ENT_QUOTES, 'UTF-8') ?>"></i>
      <h6><?= htmlspecialchars($paymentMethod['label'], ENT_QUOTES, 'UTF-8') ?></h6></a></div>
</div>
