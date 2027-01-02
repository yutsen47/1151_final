(() => {
  const id = Number(new URLSearchParams(location.search).get('id'));
  const order = demo.get('orders',[]).find(o => o.id === id && o.owner === demo.member()?.id);
  if (!order) {
    document.querySelector('main').textContent = '找不到訂單，請確認訂單編號及登入帳號。';
    return;
  }
  const fields = document.querySelectorAll('section > p');
  [order.id, order.receiver, order.payment, order.date].forEach((v,i) => fields[i].append(String(v)));
  document.querySelector('section h2').textContent = '總金額：新台幣 '+order.total+' 元';
  for (const item of order.items) {
    const row = document.querySelector('tbody').insertRow();
    for (const v of [item.name,item.size,item.qty,item.price]) row.insertCell().textContent = v;
  }
})();