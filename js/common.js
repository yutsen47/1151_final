// 手機選單與下拉選單
const nav = document.getElementById("nav");
const toggle = document.querySelector(".menu-toggle");
const drops = document.querySelectorAll(".nav-drop");
function closeMenu() {
  for (let i = 0; i < drops.length; i++) {
    drops[i].open = false;
  }
  nav.classList.remove("is-open");
  toggle.setAttribute("aria-expanded", "false");
  toggle.setAttribute("aria-label", "開啟選單");
}
toggle.addEventListener("click", () => {
  if (nav.classList.contains("is-open")) return closeMenu();
  nav.classList.add("is-open");
  toggle.setAttribute("aria-expanded", "true");
  toggle.setAttribute("aria-label", "關閉選單");
});
drops.forEach(drop => {
  drop.addEventListener("toggle", () => {
    if (drop.open) drops.forEach(other => {
      if (other !== drop) other.open = false;
    });
  });
});
document.addEventListener("click", event => {
  if (toggle.contains(event.target)) return;
  if (!nav.contains(event.target) || event.target.closest("a")) closeMenu();
});
document.addEventListener("keydown", event => {
  if (event.key === "Escape") closeMenu();
});
nav.addEventListener("focusout", event => {
  if (event.relatedTarget && !nav.contains(event.relatedTarget) && !toggle.contains(event.relatedTarget)) closeMenu();
});

// 頁尾的 LINE 提示
const lineButton = document.getElementById("line-button");
const toast = document.getElementById("toast");
let lineTimer;
lineButton.onclick = function () {
  clearTimeout(lineTimer);
  toast.textContent = "LINE 尚未開放";
  lineTimer = setTimeout(function () {
    toast.textContent = "";
  }, 2600);
};
