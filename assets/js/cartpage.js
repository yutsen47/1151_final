(function () {
  if ($('#submitOrderBtn') && !demo.member()) {
    location.replace('../member/member.html?next=checkout#loginBox');
    return;
  }
  const formatPrice = (n) => 'NT$' + Number(n || 0).toLocaleString('zh-TW');

  function renderCartTable() {
    const tbody = $('#cartBody');
    const totalEl = $('#totalPrice');
    if (!tbody || !totalEl) return;

    const items = getCart()
      .map((item, cartIndex) => ({ ...item, cartIndex, qty: Math.max(1, Number(item.qty) || 1), product: findProduct(item.id) }))
      ;

    if (!items.length) {
      tbody.innerHTML = '<tr><td colspan="5">購物車目前沒有商品</td></tr>';
      totalEl.textContent = formatPrice(0);
      return;
    }

    let total = 0;
    tbody.innerHTML = items.map((item) => {
      const cartIndex = item.cartIndex;
      if(!item.product)return '<tr><td colspan="4">此商品已下架</td><td><button type="button" data-action="remove" data-index="'+cartIndex+'">移除</button></td></tr>';
      const price = toNumber(item.product.price);
      const subtotal = price * item.qty;
      total += subtotal;
      return `
        <tr>
          <td>
            <a class="cart-product" href="../products/product_d.html?id=${item.product.id}">
              <img src="${item.product.img}" alt="" width="56" height="70">
              <span>${escapeHTML(item.product.name)}${cartSizeLine(item.product, item.size)}</span>
            </a>
          </td>
          <td>${formatPrice(price)}</td>
          <td>
            <button type="button" class="qty-btn" aria-label="減少數量" data-action="dec" data-index="${cartIndex}">-</button>
            <span class="amount">${item.qty}</span>
            <button type="button" class="qty-btn" aria-label="增加數量" data-action="inc" data-index="${cartIndex}">+</button>
          </td>
          <td>${formatPrice(subtotal)}</td>
          <td><button type="button" class="remove-btn" data-action="remove" data-index="${cartIndex}">移除</button></td>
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
        const product=findProduct(cart[index].id);
        if(!product || cart.filter(i=>i.id===product.id).reduce((n,i)=>n+i.qty,0)>=Math.min(99,Number(product.stock)))return showToast('商品庫存不足',true);
        cart[index].qty += 1;
      } else if (button.dataset.action === 'dec') {
        cart[index].qty = (Number(cart[index].qty) || 1) - 1;
        if (cart[index].qty <= 0) cart.splice(index, 1);
      } else if (button.dataset.action === 'remove') {
        cart.splice(index, 1);
      }

      saveCart(cart);
    });
  }

  function renderCheckout() {
    const orderList = $('#orderList');
    const checkoutTotal = $('#checkoutTotal');
    if (!orderList || !checkoutTotal) return;

    const items = getCart()
      .map((item, cartIndex) => ({ ...item, cartIndex, qty: Math.max(1, Number(item.qty) || 1), product: findProduct(item.id) }));

    let total = 0;
    orderList.innerHTML = items.length
      ? items.map((item) => {
          if(!item.product)return '<li>此商品已下架，請返回購物車移除。</li>';
          const price = toNumber(item.product.price);
          const subtotal = price * item.qty;
          total += subtotal;
          return `<li>${cartName(item.product, item.size)} × ${item.qty} - ${formatPrice(subtotal)}</li>`;
        }).join('')
      : '<li>購物車目前沒有商品</li>';
    checkoutTotal.textContent = formatPrice(total);
  }

  function bindCheckoutSubmit() {
    const button = $('#submitOrderBtn');
    if (!button) return;

    button.addEventListener('click', async () => {
      const name = $('#name')?.value.trim(), phone = $('#phone')?.value.trim(), address = $('#address')?.value.trim();
      const items = getCart();

      if (!items.length) return alert('購物車是空的，請先加入商品。');
      if (!name || !phone || !address) return alert('請填寫姓名、電話和收件地址。');
      const details = [];
      for (const item of items) {
        const p = findProduct(item.id);
        if (!p || items.filter(i => i.id === p.id).reduce((n,i) => n+i.qty,0) > p.stock) return alert('商品已下架或庫存不足。');
        details.push({id:p.id,name:p.name,size:item.size || '',qty:item.qty,price:toNumber(p.price)});
      }
      const orders = demo.get('orders',[]);
      const order = {
        id:orders.length+1, owner:demo.member().id, receiver:name,
        payment:{transfer:'銀行轉帳',cod:'貨到付款',card:'信用卡（展示）'}[$('#paymentMethod').value], date:demo.date(),
        items:details, total:details.reduce((sum,i) => sum+i.price*i.qty,0)
      };
      demo.set('orders',[order,...orders]);
      store.set('cart',[]);
      location.href = 'order_done.html?id='+order.id;
    });
  }
  document.addEventListener('DOMContentLoaded', () => {
    document.addEventListener('cartchange', () => {
      renderCartTable();
      renderCheckout();
    });
    bindCartEvents();
    renderCartTable();
    renderCheckout();
    bindCheckoutSubmit();
  });
})();
