<script src="assets/js/bootstrap.bundle.min.js"></script>
<script src="assets/js/jquery.min.js"></script>
<?php if ($scripts['swiperFirst']): ?>
<script src="assets/js/swiper-bundle.min.js"></script>
<script src="assets/js/jquery.magnific-popup.min.js"></script>
<?php else: ?>
<script src="assets/js/jquery.magnific-popup.min.js"></script>
<script src="assets/js/swiper-bundle.min.js"></script>
<?php endif; ?>
<script src="assets/js/jquery.countdown.min.js"></script>
<script src="assets/js/jquery.nice-select.min.js"></script>
<script src="assets/js/theme-switching.js"></script>
<?php if ($scripts['network']): ?>
<script src="assets/js/no-internet.js"></script>
<?php endif; ?>
<script src="assets/js/active.js?v=<?= filemtime(__DIR__ . '/../../assets/js/active.js') ?>"></script>
<script src="assets/js/commerce.js?v=<?= filemtime(__DIR__ . '/../../assets/js/commerce.js') ?>"></script>
<script src="assets/js/scroll-top.js?v=<?= filemtime(__DIR__ . '/../../assets/js/scroll-top.js') ?>"></script>
<script src="assets/js/catalog.js?v=<?= filemtime(__DIR__ . '/../../assets/js/catalog.js') ?>"></script>
<script src="assets/js/pwa.js?v=<?= filemtime(__DIR__ . '/../../assets/js/pwa.js') ?>"></script>
