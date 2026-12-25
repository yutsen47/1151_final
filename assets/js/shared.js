/* shared.js：各頁共用（提示、購物車、登入、商品卡片）。*/

/*工具*/
const $ = (sel) => document.querySelector(sel);

const store = {
  get(key, fallback) {
    try { return JSON.parse(localStorage.getItem(key)) ?? fallback; }
    catch { return fallback; }
  },
  set(key, value) {
    try { localStorage.setItem(key, JSON.stringify(value)); } catch {}
  },
};

function escapeHTML(text) {
  const map = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };
  return String(text).replace(/[&<>"']/g, (c) => map[c]);
}

const toNumber = (price) => Number(String(price).replace(/\D/g, ''));
const formatPrice = (n) => 'NT$ ' + n.toLocaleString('en-US');

/* 商品資料*/
function getAllProducts() {
  return CATEGORIES.flatMap((cat) =>
    cat.subs.flatMap((sub) =>
      sub.products.map((p) => ({ ...p, catId: cat.id, catName: cat.name }))
    )
  );
}
// 首頁使用 R01 等編號，購物車仍沿用數字 ID。
function findProduct(id) {
  const code = String(id).trim().toUpperCase();
  return getAllProducts().find((p) => p.id === Number(id) || p.code === code);
}

/*提示訊息*/
let toastTimer;
function showToast(message, isError = false) {
  const toast = $('#toast');
  if (!toast) return;
  toast.textContent = message;
  toast.className = isError ? 'show error' : 'show';
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => (toast.className = ''), 2000);
}

/*購物車*/
const getCart = () => store.get('cart', []);

function saveCart(cart) {
  store.set('cart', cart);
  renderCart();
}

function addToCart(id, qty = 1) {
  const product = findProduct(id);
  if (!product) return;
  const cart = getCart();
  const item = cart.find((i) => i.id === product.id);
  if (item) item.qty += qty;
  else cart.push({ id: product.id, qty });
  saveCart(cart);
  showToast('已加入購物車：' + product.name);
}

function changeQty(id, diff) {
  const cart = getCart()
    .map((i) => (i.id === id ? { ...i, qty: i.qty + diff } : i))
    .filter((i) => i.qty > 0);
  saveCart(cart);
}

function renderCart() {
  const items = getCart()
    .map((i) => ({ ...i, product: findProduct(i.id) }))
    .filter((i) => i.product);

  const badge = $('#cart-count');
  if (badge) badge.textContent = items.reduce((sum, i) => sum + i.qty, 0);

  const body = $('#drawer-body');
  if (!body) return;

  body.innerHTML = items.length
    ? items.map(({ id, qty, product }) => `
        <div class="cart-item">
          <img class="cart-item-img" src="${product.img}" alt="">
          <div class="cart-item-info">
            <div class="cart-item-name">${product.name}</div>
            <div class="cart-item-price">${product.price}</div>
          </div>
          <div class="cart-qty">
            <button class="qty-btn" data-id="${id}" data-diff="-1">－</button>
            <span>${qty}</span>
            <button class="qty-btn" data-id="${id}" data-diff="1">＋</button>
          </div>
          <button class="cart-remove" data-id="${id}" data-diff="${-qty}">✕</button>
        </div>`).join('')
    : '<div class="cart-empty">購物車是空的</div>';

  const total = items.reduce((sum, i) => sum + toNumber(i.product.price) * i.qty, 0);
  $('#cart-total').textContent = '合計 ' + formatPrice(total);
}

function initCart() {
  document.body.insertAdjacentHTML('beforeend', `
    <div class="drawer-overlay" id="drawer-overlay">
      <div class="cart-drawer">
        <div class="drawer-header">
          <h3>購物車</h3>
          <button class="cart-remove" id="drawer-close">✕</button>
        </div>
        <div class="drawer-body" id="drawer-body"></div>
        <div class="drawer-footer">
          <span class="cart-total-text" id="cart-total"></span>
          <button class="btn-accent" id="checkout-btn">結帳</button>
        </div>
      </div>
    </div>`);

  const overlay = $('#drawer-overlay');
  $('#cart-btn')?.addEventListener('click', () => overlay.classList.add('visible'));

  overlay.addEventListener('click', (e) => {
    if (e.target === overlay || e.target.id === 'drawer-close') {
      overlay.classList.remove('visible');
    }
    const btn = e.target.closest('[data-diff]');
    if (btn) changeQty(Number(btn.dataset.id), Number(btn.dataset.diff));
  });

  $('#checkout-btn').addEventListener('click', () => {
    if (!getCart().length) {
      showToast('購物車是空的', true);
      return;
    }
    window.location.href = '../cart/cart.html';
  });

  renderCart();
}

/*登入*/
function renderAuth() {
  const name = store.get('user', null);
  if ($('#auth-btn')) $('#auth-btn').style.display = name ? 'none' : '';
  if ($('#user-info')) {
    $('#user-info').hidden = !name;
    $('#user-info').style.display = name ? 'flex' : 'none';
  }
  if ($('#header-username')) $('#header-username').textContent = name || '';
}

function initAuth() {
  $('#auth-btn')?.addEventListener('click', () => {
    const name = prompt('請輸入暱稱')?.trim();
    if (!name) return;
    store.set('user', name);
    renderAuth();
  });
  $('#logout-btn')?.addEventListener('click', () => {
    store.set('user', null);
    renderAuth();
  });
  renderAuth();
}

/*商品卡片*/
function createCard(product) {
  const card = document.createElement('div');
  card.className = 'card';
  card.innerHTML = `
    <a class="card-img" href="product_d.html?id=${product.id}">
      <img src="${product.img}" alt="${product.name}">
    </a>
    <div class="card-body">
      <div class="card-name">${product.name}</div>
      <div class="card-footer">
        <span class="price">${product.price}</span>
        <div class="card-actions">
          <button class="add-cart-btn">加入購物車</button>
          <button class="add-cart-btn wish-btn">♡ 追蹤</button>
        </div>
      </div>
    </div>`;

  const wishBtn = card.querySelector('.wish-btn');
  const paint = () => {
    const saved = store.get('wishlist', []).includes(product.id);
    wishBtn.classList.toggle('active', saved);
    wishBtn.textContent = saved ? '♥ 已追蹤' : '♡ 追蹤';
  };

  wishBtn.addEventListener('click', () => {
    const list = store.get('wishlist', []);
    const saved = list.includes(product.id);
    store.set('wishlist', saved ? list.filter((x) => x !== product.id) : [...list, product.id]);
    paint();
    showToast(saved ? '已取消追蹤' : '已加入追蹤');
  });

  card.querySelector('.add-cart-btn').addEventListener('click', () => addToCart(product.id));
  paint();
  return card;
}

// 兩個商品頁都在頁尾載入這支程式，按鈕已經存在。
if ($('#cart-btn')) initCart();
if ($('#auth-btn')) initAuth();
