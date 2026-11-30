<div class="row g-1 align-items-center">
            <div class="col-8">
              <!-- Product Categories Slide-->
              <div class="product-catagories swiper catagory-slides">
                <div class="swiper-wrapper"><a class="shadow-sm swiper-slide" href="#"><img src="assets/img/product/5.png" alt="">Meubles</a><a class="shadow-sm swiper-slide" href="#"><img src="assets/img/product/9.png" alt="">Chaises</a><a class="shadow-sm swiper-slide" href="#"><img src="assets/img/product/4.png" alt="">Tables</a><a class="shadow-sm swiper-slide" href="#"><img src="assets/img/product/9.png" alt="">Chaises</a><a class="shadow-sm swiper-slide" href="#"><img src="assets/img/product/4.png" alt="">Tables</a></div>
              </div>
            </div>
            <div class="col-4">
              <!-- Select Product Catagory-->
              <div class="select-product-catagory">
                <?php $currentSort = $catalog['params']['sort'] ?? ''; ?>
                <select class="right small border-0" id="selectProductCatagory" name="sort" aria-label="Trier les produits" data-catalog-sort>
                  <option value="">Trier : populaire</option>
                  <option value="price-asc"<?= $currentSort === 'price-asc' ? ' selected' : '' ?>>Prix : croissant</option>
                  <option value="price-desc"<?= $currentSort === 'price-desc' ? ' selected' : '' ?>>Prix : décroissant</option>
                  <option value="rating"<?= $currentSort === 'rating' ? ' selected' : '' ?>>Mieux notés</option>
                </select>
              </div>
            </div>
          </div>
