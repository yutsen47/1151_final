function setupProductSearch() {
  const dialog = document.getElementById("product-search");
  const input = document.getElementById("search-word");
  const list = document.getElementById("search-list");
  const template = document.getElementById("search-item");
  const count = document.getElementById("search-count");
  const clear = document.getElementById("search-clear");
  const reset = document.getElementById("search-reset");
  const types = dialog.querySelectorAll(".search-types button");
  let selected = ""; // 空字串表示全部分類

  // 商品資料和商品頁共用 data.js，前十二筆依首頁新品順序排列。
  const newCodes = ["R01", "B01", "N01", "E01", "BK01", "H01", "NR01", "R04", "E03", "N03", "H05", "NR04"];
  const groups = {};
  const products = [];
  for (const category of CATEGORIES) {
    groups[category.code] = category;
    for (const sub of category.subs) {
      products.push(...sub.products);
    }
  }
  function displayOrder(product) {
    const position = newCodes.indexOf(product.code);
    return position < 0 ? newCodes.length : position;
  }
  products.sort((a, b) => displayOrder(a) - displayOrder(b));

  // 同時接受「項鏈」和「項鍊」。
  function clean(text) {
    return text.normalize("NFKC").toLowerCase()
      .replace(/鏈/g, "鍊").replace(/銹/g, "鏽")
      .replace(/[\s・·，,、()／/_-]/g, "");
  }

  // 初次開啟才建立商品列。
  function buildList() {
    for (const product of products) {
      const type = product.categoryCode || product.code.match(/^[A-Z]+/)?.[0];
      const group = groups[type] || CATEGORIES[0];
      const row = template.content.querySelector("li").cloneNode(true);
      const tag = product.tag || "";
      const material = product.spec ? product.desc + " · " + product.spec : product.desc;

      row.querySelector("a").href = new URL("pages/products/product_d.html?id=" + product.code, siteRoot).href;
      row.querySelector("img").src = product.img;
      row.querySelector(".hit-code").textContent = product.code;
      row.querySelector(".hit-name").textContent = product.name;
      const detail = row.querySelector(".hit-material");
      detail.textContent = material + "｜";
      const stock = document.createElement("span");
      stock.className = "hit-stock";
      detail.appendChild(stock);
      row.querySelector(".hit-price").textContent = product.price;

      row.dataset.type = type;
      row.dataset.code = product.code.toLowerCase();
      const label = tag === "NEW" ? "新品上市 NEW" : tag;
      row.dataset.english = clean(group.id);
      row.dataset.keywords = [group.name, product.name, material, label]
        .map(clean).join(" ");
      list.appendChild(row);
    }
  }

  function updateStock() {
    products.forEach((product, index) => {
      const row = list.children[index];
      const raw = String(product.stock ?? "").trim();
      const amount = /^\d+$/.test(raw) ? Number(raw) : null;
      const soldOut = amount === 0 || (amount === null && product.tag === "售完");
      row.querySelector(".hit-stock").textContent = "庫存 " + (soldOut ? 0 : amount ?? "待確認");
      row.querySelector(".hit-tag").textContent = soldOut ? "售完" : (product.tag === "售完" ? "" : product.tag || "");
      row.classList.toggle("sold-out", soldOut);
    });
  }

  // 用空格分開的詞必須同時符合。
  function filterList() {
    const words = input.value.trim().split(/\s+/).map(clean).filter(word => word !== "");
    const phrase = clean(input.value);
    let total = 0;
    for (const row of list.children) {
      const rightType = !selected || row.dataset.type === selected;
      // 整個英文分類可含空格，單獨搜尋 ring 只會找到戒指。
      const englishMatch = phrase.length > 2 && row.dataset.english.startsWith(phrase);
      const matches = englishMatch || words.every(word => {
        const prefix = word.toUpperCase();
        if (groups[prefix]) return row.dataset.type === prefix;
        // 編號從頭比對，避免輸入 R01 時也找到 NR01。
        if (/^[a-z]{1,2}\d{1,2}$/.test(word)) return row.dataset.code.startsWith(word);
        return row.dataset.english.startsWith(word) || row.dataset.keywords.includes(word);
      });
      row.hidden = !(rightType && matches);
      if (!row.hidden) total++;
    }
    for (const button of types) {
      button.setAttribute("aria-pressed", button.value === selected);
    }
    clear.hidden = !input.value;
    reset.hidden = !selected && !input.value;
    count.textContent = (reset.hidden ? "全部商品" : "搜尋結果") + " · " + total + " 件";
    dialog.querySelector(".search-empty").hidden = total !== 0;
    dialog.querySelector(".search-scroll").scrollTop = 0;
  }

  document.getElementById("search-open").addEventListener("click", () => {
    closeMenu();
    if (!list.children.length) buildList();
    updateStock();
    dialog.showModal();
    filterList();
    input.focus();
  });
  document.getElementById("search-close").addEventListener("click", () => dialog.close());
  dialog.addEventListener("click", event => {
    if (event.target === dialog && event.clientX < dialog.getBoundingClientRect().left) {
      dialog.close();
    }
  });
  dialog.addEventListener("keydown", event => {
    if (event.key === "Escape" && !event.isComposing) {
      event.preventDefault();
      dialog.close();
    }
  });
  for (const button of types) {
    button.addEventListener("click", () => {
      selected = button.value;
      filterList();
    });
  }
  input.addEventListener("input", event => {
    if (!event.isComposing) filterList();
  });
  input.addEventListener("compositionend", filterList);
  function clearWord() {
    input.value = "";
    filterList();
    input.focus();
  }
  clear.addEventListener("click", clearWord);
  reset.addEventListener("click", () => {
    selected = "";
    clearWord();
  });
  dialog.querySelector("form").addEventListener("submit", event => {
    event.preventDefault();
    filterList();
    const first = list.querySelector("li:not([hidden]) a");
    if (first) first.focus();
    else input.focus();
  });
}
setupProductSearch();
