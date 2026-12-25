const CART_KEY = "nocturne_cart";

function getCart() {
  try {
    const raw = localStorage.getItem(CART_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch (err) {
    console.error("讀取購物車失敗：", err);
    return [];
  }
}

function saveCart(items) {
  localStorage.setItem(CART_KEY, JSON.stringify(items));
}

function formatPrice(num) {
  return `NT$${Number(num || 0).toLocaleString("zh-TW")}`;
}

function renderCart() {
  const tbody = document.getElementById("cartBody");
  const totalEl = document.getElementById("totalPrice");
  if (!tbody || !totalEl) return;

  const items = getCart();
  tbody.innerHTML = "";

  if (items.length === 0) {
    tbody.innerHTML = `
      <tr>
        <td colspan="5">購物車目前沒有商品</td>
      </tr>
    `;
    totalEl.textContent = formatPrice(0);
    return;
  }

  let total = 0;

  items.forEach((item, index) => {
    const price = Number(item.price) || 0;
    const qty = Number(item.qty) || 1;
    const subtotal = price * qty;
    total += subtotal;

    const tr = document.createElement("tr");
    tr.innerHTML = `
      <td>${item.name}</td>
      <td>${formatPrice(price)}</td>
      <td>
        <button type="button" class="qty-btn" data-action="dec" data-index="${index}">-</button>
        <span style="margin: 0 8px;">${qty}</span>
        <button type="button" class="qty-btn" data-action="inc" data-index="${index}">+</button>
      </td>
      <td>${formatPrice(subtotal)}</td>
      <td>
        <button type="button" class="remove-btn" data-action="remove" data-index="${index}">移除</button>
      </td>
    `;
    tbody.appendChild(tr);
  });

  totalEl.textContent = formatPrice(total);
}

function bindCartEvents() {
  const tbody = document.getElementById("cartBody");
  if (!tbody) return;

  tbody.addEventListener("click", (e) => {
    const btn = e.target.closest("button");
    if (!btn) return;

    const action = btn.dataset.action;
    const index = Number(btn.dataset.index);
    const items = getCart();
    if (!items[index]) return;

    if (action === "inc") {
      items[index].qty += 1;
    } else if (action === "dec") {
      items[index].qty -= 1;
      if (items[index].qty <= 0) {
        items.splice(index, 1);
      }
    } else if (action === "remove") {
      items.splice(index, 1);
    }

    saveCart(items);
    renderCart();
  });
}

document.addEventListener("DOMContentLoaded", () => {
  bindCartEvents();
  renderCart();
});