<!-- User Information-->
<div class="card user-info-card">
  <div class="card-body p-4 d-flex align-items-center gap-3">
    <div class="user-profile"><img src="assets/img/core-img/logo_medium.png" alt=""><?php if ($profileEditable): ?>
      <div class="change-user-thumb">
        <form>
          <input class="form-control-file" type="file">
          <button><i class="ti ti-pencil"></i></button>
        </form>
      </div>
    <?php endif; ?></div>
    <div class="user-info">
      <p class="mb-1 text-white">@designing-world</p>
      <h5 class="mb-0 text-white">L'art du meuble</h5>
    </div>
  </div>
</div>
