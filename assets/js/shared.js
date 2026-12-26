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

const isProductPage = Boolean($('#product-sections') || $('#pd-main-img'));

/*提示訊息*/
let toastTimer;
function showToast(message, isError = false) {
  const toast = $('#toast');
  if (!toast) return;
  toast.textContent = message;
  if (isProductPage) {
    toast.className = isError ? 'show error' : 'show';
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => (toast.className = ''), 2000);
    return;
  }
  toast.classList.toggle('error', isError);
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => { toast.textContent = ''; }, 2300);
}

/*購物車*/
const getCart = () => store.get('cart', []);

function saveCart(cart) {
  store.set('cart', cart);
  renderCart();
  if (!isProductPage) document.dispatchEvent(new Event('cartchange'));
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
    .map((i) => (i.id === id ? { ...i, qty: isProductPage ? i.qty + diff : Math.min(99, i.qty + diff) } : i))
    .filter((i) => i.qty > 0);
  saveCart(cart);
}

function renderCart() {
  const items = getCart()
    .map((i) => ({ ...i, product: findProduct(i.id) }))
    .filter((i) => i.product);

  const badge = $('#cart-count');
  const totalQty = items.reduce((sum, i) => sum + i.qty, 0);
  badge.textContent = totalQty;
  badge.hidden = !totalQty;
  $('#cart-btn').setAttribute('aria-label', totalQty ? '購物車，' + totalQty + ' 件' : '購物車');

  const body = $('#drawer-body');
  if (!body || (!isProductPage && !$('#cart-drawer').open)) return;

  body.innerHTML = items.length
    ? items.map(({ id, qty, product }) => `
        <div class="cart-item">
          <img class="cart-item-img" src="${product.img}" alt="">
          <div class="cart-item-info">
            <div class="cart-item-name">${product.name}</div>
            <div class="cart-item-price">${product.price}</div>
          </div>
          <div class="cart-qty">
            <button class="qty-btn" data-id="${id}" data-diff="-1" aria-label="減少數量">－</button>
            <span>${qty}</span>
            <button class="qty-btn" data-id="${id}" data-diff="1" aria-label="增加數量">＋</button>
          </div>
          <button class="cart-remove" aria-label="移除商品" data-id="${id}" data-diff="${-qty}">✕</button>
        </div>`).join('')
    : '<div class="cart-empty">購物車是空的</div>';

  const total = items.reduce((sum, i) => sum + toNumber(i.product.price) * i.qty, 0);
  $('#cart-total').textContent = '合計 ' + formatPrice(total);
}

function initProductCart() {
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
  $('#cart-btn').addEventListener('click', (event) => {
    event.preventDefault();
    closeMenu();
    overlay.classList.add('visible');
  });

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

function openCart() {
  closeMenu();
  $('#cart-drawer').showModal();
  renderCart();
}

function initCart() {
  document.body.insertAdjacentHTML('beforeend', `
    <dialog id="cart-drawer" aria-labelledby="drawer-title">
      <div class="drawer-header">
        <h2 id="drawer-title">購物車</h2>
        <button type="button" id="drawer-close" aria-label="關閉購物車">✕</button>
      </div>
      <div id="drawer-body"></div>
      <div class="drawer-footer">
        <span id="cart-total"></span>
        <a class="btn primary" id="checkout-btn" href="${$('#cart-btn').href}">查看購物車</a>
      </div>
    </dialog>`);

  const drawer = $('#cart-drawer');
  $('#cart-btn').addEventListener('click', (event) => {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    openCart();
  });
  $('#drawer-close').addEventListener('click', () => drawer.close());
  drawer.addEventListener('click', (event) => {
    if (event.target === drawer && event.clientX < drawer.getBoundingClientRect().left) {
      drawer.close();
    }
    const button = event.target.closest('[data-diff]');
    if (button) changeQty(Number(button.dataset.id), Number(button.dataset.diff));
  });
  function refreshCart() {
    renderCart();
    document.dispatchEvent(new Event('cartchange'));
  }
  window.addEventListener('pageshow', refreshCart);
  window.addEventListener('storage', refreshCart);
  renderCart();
}

/*登入*/
function updateMemberLabel() {
  let current = "";
  try {
    current = localStorage.getItem("currentUser");
  } catch {}
  const label = current ? "會員中心" : "會員登入";
  document.getElementById("member-label").textContent = label;
  document.querySelector(".member-link").setAttribute("aria-label", label);
}

updateMemberLabel();
window.addEventListener("pageshow", updateMemberLabel);
window.addEventListener("storage", updateMemberLabel);

/*商品卡片*/
/*商品卡片*/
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
        </div>
      </div>
    </div>`;

  card.querySelector('.add-cart-btn').addEventListener('click', () => addToCart(product.id));
  return card;
}

// 兩個商品頁都在頁尾載入這支程式，按鈕已經存在。
if (isProductPage) initProductCart();
else initCart();
