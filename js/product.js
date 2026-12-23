/* product.js：商品詳情頁。要放在 data.js、shared.js 之後載入 */
(function () {
  // 網址例如 product.html?id=8；沒帶 id 就顯示第 1 件
  const id = new URLSearchParams(location.search).get('id') || 1;
  const product = findProduct(id);

  if (!product) {
    $('.pd-main').innerHTML = '<p>找不到這件商品</p>';
    return;
  }

  /* ---------- 基本資料 ---------- */
  document.title = product.name + '｜NOCTURNE';
  $('#pd-main-img').src = product.img;
  $('#pd-main-img').alt = product.name;
  $('#pd-name').textContent = product.name;
  $('#pd-price').textContent = product.price;
  $('#pd-cat-tag').textContent = product.catName;
  $('#bc-category').textContent = product.catName;
  $('#bc-product').textContent = product.name;

  // data.js 有 desc、specs、tags 欄位就用，沒有就顯示預設值
  $('#pd-desc').textContent = product.desc || '商品介紹準備中。';

  const specs = Object.entries(product.specs || {});
  $('#pd-specs-table').innerHTML = specs
    .map(([k, v]) => `<tr><th>${k}</th><td>${v}</td></tr>`).join('');
  $('#pd-specs-block').hidden = specs.length === 0;

  $('#pd-tags').innerHTML = (product.tags || [])
    .map((t) => `<span class="pd-tag">${t}</span>`).join('');

  // 目前每件商品只有一張圖；之後可在 data.js 加 images: [...]
  const images = product.images || [product.img];
  $('#pd-thumbs').innerHTML = images
    .map((src) => `<img class="pd-thumb" src="${src}" alt="">`).join('');
  $('#pd-thumbs').addEventListener('click', (e) => {
    if (e.target.matches('.pd-thumb')) $('#pd-main-img').src = e.target.src;
  });

  /* ---------- 數量、購物車、收藏 ---------- */
  const qtyInput = $('#pd-qty');
  const setQty = (n) => (qtyInput.value = Math.min(99, Math.max(1, Math.floor(n) || 1)));

  $('#qty-minus').addEventListener('click', () => setQty(Number(qtyInput.value) - 1));
  $('#qty-plus').addEventListener('click', () => setQty(Number(qtyInput.value) + 1));
  qtyInput.addEventListener('change', () => setQty(Number(qtyInput.value)));
  $('#pd-add-cart').addEventListener('click', () => addToCart(product.id, Number(qtyInput.value)));

  const isSaved = () => store.get('wishlist', []).includes(product.id);
  const paintWish = () => $('#pd-wishlist').classList.toggle('active', isSaved());

  $('#pd-wishlist').addEventListener('click', () => {
    const list = store.get('wishlist', []);
    const next = isSaved() ? list.filter((x) => x !== product.id) : [...list, product.id];
    store.set('wishlist', next);
    paintWish();
    showToast(isSaved() ? '已加入收藏' : '已取消收藏');
  });
  paintWish();

  /* ---------- 評價 ---------- */
  const reviewKey = 'reviews_' + product.id;
  let picked = 0;

  const starsHTML = (score) =>
    [1, 2, 3, 4, 5].map((i) => {
      const type = score >= i ? 'filled' : score >= i - 0.5 ? 'half' : '';
      return `<span class="star ${type}">★</span>`;
    }).join('');

  function renderReviews() {
    const reviews = store.get(reviewKey, []);
    const count = reviews.length;
    const avg = count ? reviews.reduce((s, r) => s + r.stars, 0) / count : 0;
    const score = count ? avg.toFixed(1) : '0.0';

    $('#pd-stars-summary').innerHTML = starsHTML(avg);
    $('#pbs-stars').innerHTML = starsHTML(avg);
    $('#pd-rating-score').textContent = score;
    $('#pbs-number').textContent = score;
    $('#pd-rating-count').textContent = `（${count} 則評價）`;
    $('#pbs-total').textContent = `${count} 則評價`;

    $('#pd-bar-chart').innerHTML = [5, 4, 3, 2, 1].map((n) => {
      const c = reviews.filter((r) => r.stars === n).length;
      const pct = count ? (c / count) * 100 : 0;
      return `
        <div class="pd-bar-row">
          <span>${n} ★</span>
          <div class="pd-bar-track"><div class="pd-bar-fill" style="width:${pct}%"></div></div>
          <span>${c}</span>
        </div>`;
    }).join('');

    $('#pd-review-list').innerHTML = count
      ? reviews.map((r) => `
          <div class="pd-review-item">
            <strong>${escapeHTML(r.author)}</strong>
            <div class="pd-stars">${starsHTML(r.stars)}</div>
            <p>${escapeHTML(r.text)}</p>
          </div>`).join('')
      : '<p>目前還沒有評價</p>';
  }

  const pickStars = document.querySelectorAll('.pick-star');
  function paintPicker() {
    pickStars.forEach((s) => s.classList.toggle('active', Number(s.dataset.v) <= picked));
  }
  pickStars.forEach((s) =>
    s.addEventListener('click', () => {
      picked = Number(s.dataset.v);
      paintPicker();
    })
  );

  $('#pd-review-submit').addEventListener('click', () => {
    const author = $('#pd-review-author').value.trim();
    const text = $('#pd-review-text').value.trim();
    if (!picked || !author || !text) {
      showToast('請選星等並填寫暱稱與心得', true);
      return;
    }
    store.set(reviewKey, [{ author, text, stars: picked }, ...store.get(reviewKey, [])]);
    $('#pd-review-author').value = '';
    $('#pd-review-text').value = '';
    picked = 0;
    paintPicker();
    renderReviews();
    showToast('評價已送出');
  });

  renderReviews();

  /* ---------- 庫存與同類商品 ---------- */
  $('#pd-stock').textContent = product.stock === 0 ? '已售完' : '庫存充足';
  $('#pd-add-cart').disabled = product.stock === 0;

  getAllProducts()
    .filter((p) => p.catId === product.catId && p.id !== product.id)
    .slice(0, 4)
    .forEach((p) => $('#pd-related-grid').appendChild(createCard(p)));
})();