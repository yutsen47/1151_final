// 直接讀取 HTML 表格，避免手動維護兩份尺寸資料。
const sizer = document.getElementById("sizer");
const method = document.getElementById("measure");
const input = document.getElementById("length");
const result = document.getElementById("size-result");
const rows = document.getElementById("sizes").tBodies[0].rows;

function clearSize() {
  result.value = "";
  for (let i = 0; i < rows.length; i++) {
    rows[i].classList.remove("match");
  }
}

method.onchange = function () {
  input.value = "";
  if (method.value === "diameter") {
    input.placeholder = "例如 16.5";
  } else {
    input.placeholder = "例如 51.8";
  }
  clearSize();
};
input.oninput = clearSize;

sizer.onsubmit = function (event) {
  event.preventDefault();
  clearSize();

  // 欄位順序為美圍、內徑、周長。
  let column = 1;
  if (method.value === "circumference") {
    column = 2;
  }

  // 先換成十分之一毫米的整數，避免兩筆同樣接近時被小數誤差影響。
  const target = Math.round(input.valueAsNumber * 10);
  const min = Math.round(Number(rows[0].cells[column].textContent) * 10);
  const max = Math.round(Number(rows[rows.length - 1].cells[column].textContent) * 10);

  if (target < min || target > max) {
    result.value = "這張表的範圍是 " + min / 10 + "–" + max / 10 + " mm，請再確認測量方式和單位。";
    return;
  }

  let best = Infinity;
  let labels = [];
  for (let i = 0; i < rows.length; i++) {
    const size = Math.round(Number(rows[i].cells[column].textContent) * 10);
    const difference = Math.abs(size - target);
    if (difference < best) {
      best = difference;
    }
  }
  for (let i = 0; i < rows.length; i++) {
    const size = Math.round(Number(rows[i].cells[column].textContent) * 10);
    if (Math.abs(size - target) === best) {
      rows[i].classList.add("match");
      labels.push("US " + rows[i].cells[0].textContent);
    }
  }
  if (labels.length === 1) {
    result.value = "最接近 " + labels[0] + "。";
  } else {
    result.value = "介於 " + labels.join(" 與 ") + " 之間，建議試戴。";
  }
};
