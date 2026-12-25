/* main.js：商品總覽頁。要放在 data.js、shared.js 之後載入 */
(function () {
  const container = $('#product-sections');
  if (!container) return;

  CATEGORIES.forEach((cat) => {
    const section = document.createElement('section');
    section.className = 'category-section';
    section.id = cat.id;
    section.innerHTML = `<h2 class="category-title">${cat.name}</h2><div class="product-grid"></div>`;

    const grid = section.querySelector('.product-grid');
    cat.subs.forEach((sub) =>
      sub.products.forEach((p) => grid.appendChild(createCard(p)))
    );
    container.appendChild(section);
  });

  // 首頁傳 R、BK 等代碼，商品詳情頁傳 rings、belt_buckles 等分類名稱。
  const params = new URLSearchParams(location.search);
  if (params.get('cart') === 'open') $('#cart-btn').click();
  const requested = params.get('category') || '';
  const category = CATEGORIES.find((cat) =>
    cat.code === requested.toUpperCase() || cat.id === requested.toLowerCase()
  );
  if (category && !location.hash) {
    window.addEventListener('load', () => {
      if (!location.hash) document.getElementById(category.id).scrollIntoView();
    });
  }
})();
if (location.hash) {
  document.getElementById(location.hash.slice(1))?.scrollIntoView();
}
