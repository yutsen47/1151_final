(function () {
  const formatPrice = (n) => 'NT$' + Number(n || 0).toLocaleString('zh-TW');

  function getCart() {
    return store.get('cart', []);
  }

  function saveCart(cart) {
    store.set('cart', cart);
  }

  function renderCart() {
    const tbody = $('#cartBody');
    const totalEl = $('#totalPrice');
    if (!tbody || !totalEl) return;

    const items = getCart()
      .map((item) => ({ ...item, qty: Math.max(1, Number(item.qty) || 1), product: findProduct(item.id) }))
      .filter((item) => item.product);

    if (!items.length) {
      tbody.innerHTML = '<tr><td colspan="5">購物車目前沒有商品</td></tr>';
      totalEl.textContent = formatPrice(0);
      return;
    }

    let total = 0;
    tbody.innerHTML = items.map((item, index) => {
      const price = toNumber(item.product.price);
      const subtotal = price * item.qty;
      total += subtotal;
      return `
        <tr>
          <td>${escapeHTML(item.product.name)}</td>
          <td>${formatPrice(price)}</td>
          <td>
            <button type="button" class="qty-btn" data-action="dec" data-index="${index}">-</button>
            <span style="margin: 0 8px;">${item.qty}</span>
            <button type="button" class="qty-btn" data-action="inc" data-index="${index}">+</button>
          </td>
          <td>${formatPrice(subtotal)}</td>
          <td><button type="button" class="remove-btn" data-action="remove" data-index="${index}">移除</button></td>
        </tr>`;
    }).join('');

    totalEl.textContent = formatPrice(total);
  }

  function bindCartEvents() {
    const tbody = $('#cartBody');
    if (!tbody) return;

    tbody.addEventListener('click', (event) => {
      const button = event.target.closest('button');
      if (!button) return;

      const index = Number(button.dataset.index);
      const cart = getCart();
      if (!cart[index]) return;

      if (button.dataset.action === 'inc') {
        cart[index].qty = Math.min(99, (Number(cart[index].qty) || 1) + 1);
      } else if (button.dataset.action === 'dec') {
        cart[index].qty = (Number(cart[index].qty) || 1) - 1;
        if (cart[index].qty <= 0) cart.splice(index, 1);
      } else if (button.dataset.action === 'remove') {
        cart.splice(index, 1);
      }

      saveCart(cart);
      renderCart();
    });
  }

  function renderCheckout() {
    const orderList = $('#orderList');
    const checkoutTotal = $('#checkoutTotal');
    if (!orderList || !checkoutTotal) return;

    const items = getCart()
      .map((item) => ({ ...item, qty: Math.max(1, Number(item.qty) || 1), product: findProduct(item.id) }))
      .filter((item) => item.product);

    let total = 0;
    orderList.innerHTML = items.length
      ? items.map((item) => {
          const price = toNumber(item.product.price);
          const subtotal = price * item.qty;
          total += subtotal;
          return `<li>${escapeHTML(item.product.name)} × ${item.qty} - ${formatPrice(subtotal)}</li>`;
        }).join('')
      : '<li>購物車目前沒有商品</li>';
    checkoutTotal.textContent = formatPrice(total);
  }

  function bindCheckoutSubmit() {
    const button = $('#submitOrderBtn');
    if (!button) return;

    button.addEventListener('click', () => {
      const name = $('#name')?.value.trim();
      const phone = $('#phone')?.value.trim();
      const address = $('#address')?.value.trim();

      if (!getCart().length) {
        alert('購物車是空的，請先加入商品。');
        return;
      }
      if (!name || !phone || !address) {
        alert('請填寫姓名、電話和收件地址。');
        return;
      }

      store.set('cart', []);
      renderCheckout();

      const cartBody = $('#cartBody');
      if (cartBody) cartBody.innerHTML = '';
      alert('訂單已送出，購物車已清空。');
    });
  }

  document.addEventListener('DOMContentLoaded', () => {
    bindCartEvents();
    renderCart();
    renderCheckout();
    bindCheckoutSubmit();
  });
})();
