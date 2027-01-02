// 品名和連結從同一張卡片取得，輪播時同步切換。
function setupAd() {
  const cards = document.querySelectorAll("#arrivals .product-card");
  const adName = document.querySelector(".ad-name");
  const control = document.getElementById("ad-toggle");
  const order = [1, 0, 2, 3];  // B01、R01、N01、E01
  let current = 0;
  let paused = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function updateAd() {
    const card = cards[order[current]];
    adName.textContent = card.querySelector("h3").textContent;
    adName.setAttribute("href", card.getAttribute("href"));
  }
/* 我問ai怎麼做按鈕，他告訴我這個方法。 */
  function updateControl() {
    control.classList.toggle("paused", paused);
    control.setAttribute("aria-label", paused ? "播放輪播" : "暫停輪播");
  }
  updateAd();
  updateControl();
  control.onclick = function () {
    paused = !paused;
    updateControl();
  };
  setInterval(function () {
    if (paused || document.hidden || adName.matches(":hover, :focus")) return;
    current = (current + 1) % order.length;
    updateAd();
  }, 5500);
}
setupAd();
setupSlider();

// 新品：由卡片實際寬度推算一頁的張數，手機也可以直接滑動。
function setupSlider() {
  const track = document.querySelector("#arrivals");
  const dots = document.querySelector("#dots");
  const prev = document.querySelector("#prev");
  const next = document.querySelector("#next");
  let pageWidth, pages, current;

  function sync() {
    current = Math.round(track.scrollLeft / pageWidth);
    prev.disabled = current === 0;
    next.disabled = current >= pages - 1;
    Array.from(dots.children).forEach((dot, index) => {
      if (index === current) dot.setAttribute("aria-current", "page");
      else dot.removeAttribute("aria-current");
    });
  }
  function jump(index) {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    track.scrollTo({ left: index * pageWidth, behavior: reduced ? "instant" : "smooth" });
  }
  function measure() {
    const gap = parseFloat(getComputedStyle(track).columnGap);
    pageWidth = track.clientWidth + gap;
    pages = Math.round((track.scrollWidth + gap) / pageWidth);
    dots.replaceChildren();
    for (let i = 0; i < pages; i++) {
      const dot = document.createElement("button");
      dot.setAttribute("aria-label", "第 " + (i + 1) + " 組新品");
      dot.addEventListener("click", () => jump(i));
      dots.append(dot);
    }
    sync();
  }
  measure();
  window.addEventListener("resize", measure);
  track.addEventListener("scroll", sync);
  prev.addEventListener("click", () => jump(current - 1));
  next.addEventListener("click", () => jump(current + 1));
}

const subscribe = document.getElementById("subscribe");
const message = document.getElementById("subscribe-message");
subscribe.addEventListener("input", () => {
  message.textContent = "";
});
subscribe.addEventListener("submit", event => {
  if (subscribe.getAttribute("action")?.trim()) return;
  event.preventDefault();
  message.textContent = "目前為展示頁，尚未送出訂閱。";
});

async function showHomeViews() {
  const counter = document.getElementById("view-count");
  const scope = document.getElementById("view-scope");
  if (!counter) return;
  if (scope) scope.textContent = "";  

  const count = counter.dataset.count.trim();
  if (count !== "") {
    counter.textContent = /^\d+$/.test(count) ? Number(count).toLocaleString("zh-TW") : "-";
    return;
  }
}
  showHomeViews();
