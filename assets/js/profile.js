    async function copyCode(code, btn) {
      let copied = false;
      try {
        if (navigator.clipboard && navigator.clipboard.writeText) {
          await navigator.clipboard.writeText(code);
          copied = true;
        }
      } catch (e) {}
      if (!copied) {
        const field = document.createElement("textarea");
        field.value = code;
        field.setAttribute("readonly", "");
        field.style.cssText = "position:fixed;left:-9999px;top:0";
        document.body.appendChild(field);
        field.select();
        try { copied = document.execCommand("copy"); } catch (e) {}
        field.remove();
        if (btn) btn.focus();
      }
      if (!copied) {
        window.prompt("請手動複製優惠券代碼", code);
        return;
      }
      if (!btn) return;
      btn.innerText = "已複製";
      setTimeout(function () { btn.innerText = "複製代碼：" + code; }, 1500);
    }
(() => {
  const users = demo.users();
  const user = users.find(u => u.id === demo.get('member'));
  if (!user) return location.replace('member.html');
  $('#userName').textContent = user.name;
  $('#logout').onsubmit = event => {
    event.preventDefault();
    demo.set('member',null);
    demo.set('logout',true);
    location.replace('member.html');
  };
  $('#email').value = user.email;
  $('#profileForm').onsubmit = async event => {
    event.preventDefault();
    const email = $('#email').value.trim().toLowerCase();
    const password = $('#newPassword').value;
    const changed = email !== user.email;
    if (!email) return alert('請輸入正確的電子郵件格式。');
    if (users.some(u => u.id !== user.id && u.email === email)) return alert('此電子郵件已由其他會員使用。');
    if (password && !/^(?=.*[A-Za-z])(?=.*[0-9])[A-Za-z0-9]{8,20}$/.test(password)) return alert('新密碼需為 8~20 位，且同時包含英文和數字。');
    if (password) {
      user.salt = crypto.randomUUID();
      user.check = await demo.verifier(password,user.salt);
      $('#newPassword').value = '';
    }
    if (user.account === user.email) {
      if (localStorage.getItem('nocturneRememberedLogin') === user.account) localStorage.setItem('nocturneRememberedLogin',email);
      user.account = email;
    }
    user.email = email;
    demo.set('users',users);
    demo.notice('#memberBox h3',changed ? '資料已更新，請使用新電子郵件地址登入。' : '資料已更新。','card gray-text');
  };
  const orders = demo.get('orders',[]).filter(o => o.owner === user.id);
  const money = n => 'NT$ ' + n.toLocaleString('zh-TW');
  const rows = $('#history');
  if (!orders.length) rows.innerHTML = '<tr><td colspan="6">目前沒有購買記錄</td></tr>';
  for (const order of orders) {
    for (const item of order.items) {
      const row = rows.insertRow();
      const cell = row.insertCell();
      cell.append(order.date.slice(0,10),document.createElement('br'));
      const link = document.createElement('a');
      link.href = '../cart/order_done.html?id='+order.id;
      link.className = 'text-link';
      link.textContent = '訂單 #'+order.id;
      cell.append(link);
      for (const field of [item.name,item.size || '—',item.qty,money(item.qty*item.price)]) row.insertCell().textContent = field;
      row.insertCell().innerHTML = '訂單成立<br><span class="gray-text">'+escapeHTML(order.payment)+'<br>合計 '+money(order.total)+'</span>';
    }
  }
  const reviews = demo.get('reviews',[]).filter(r => r.owner === user.id);
  $('#reviewList').innerHTML = reviews.map(r =>
    '<div class="card"><p><b><a class="text-link" href="../products/product_d.html?id='+Number(r.product)+'">'+escapeHTML(r.name)+'</a></b></p>'+
    '<p style="color:var(--rose)">'+'★'.repeat(r.stars)+'☆'.repeat(5-r.stars)+'　'+r.stars+' / 5</p>'+
    '<p style="white-space:pre-wrap;overflow-wrap:anywhere">'+escapeHTML(r.text)+'</p><p class="gray-text">'+escapeHTML(r.author)+'　'+escapeHTML(r.date)+'</p></div>'
  ).join('') || '<div class="card"><p class="gray-text">目前沒有評論紀錄</p></div>';
})();