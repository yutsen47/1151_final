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

  // 點上方分類，捲到該區
  document.querySelectorAll('.type > li').forEach((li) =>
    li.addEventListener('click', () =>
      document.getElementById(li.dataset.catId)?.scrollIntoView({ behavior: 'smooth' })
    )
  );
})();