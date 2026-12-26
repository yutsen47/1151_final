// 網頁一載入就檢查有沒有登入過
window.onload = function () {
  showPage();
};
// AI 輔助：localStorage 讀寫與 JSON 序列化／反序列化、登入狀態切換邏輯
function getUsers() {
  var data = localStorage.getItem("users");
  if (data) {
    return JSON.parse(data);
  }
  return {};
}

function saveUsers(users) {
  localStorage.setItem("users", JSON.stringify(users));
}

function showPage() {
  updateMemberLabel();
  var current = localStorage.getItem("currentUser");
  var users = getUsers();

  if (current && users[current]) {
    document.getElementById("loginBox").classList.add("hidden");
    document.getElementById("memberBox").classList.remove("hidden");
    document.getElementById("userName").innerText = current;
    document.getElementById("email").value = users[current].email || "";
  } else {
    document.getElementById("loginBox").classList.remove("hidden");
    document.getElementById("memberBox").classList.add("hidden");
  }
}

// 註冊
function register() {
  var name = document.getElementById("username").value.trim();
  var pwd = document.getElementById("password").value;

  if (name == "" || pwd == "") {
    alert("請先輸入帳號和密碼");
    return;
  }

  var users = getUsers();
  if (users[name]) {
    alert("帳號已經存在了");
    return;
  }

  users[name] = { password: pwd, email: "" };
  saveUsers(users);
  localStorage.setItem("currentUser", name);
  alert("註冊成功");
  showPage();
}

// 登入
function login() {
  var name = document.getElementById("username").value.trim();
  var pwd = document.getElementById("password").value;
  var users = getUsers();

  if (!users[name]) {
    alert("找不到帳號，請先註冊");
    return;
  }

  if (users[name].password != pwd) {
    alert("密碼錯誤");
    return;
  }

  localStorage.setItem("currentUser", name);
  showPage();
}

// 模擬臉書 / LINE 登入
function quickLogin(type) {
  var name = type + "會員";
  var users = getUsers();
  if (!users[name]) {
    users[name] = { password: "", email: "" };
    saveUsers(users);
  }
  localStorage.setItem("currentUser", name);
  showPage();
}

// 登出
function logout() {
  localStorage.removeItem("currentUser");
  document.getElementById("username").value = "";
  document.getElementById("password").value = "";
  showPage();
}

// 複製優惠碼
function copyCode(code, btn) {
  navigator.clipboard.writeText(code);
  btn.innerText = "已複製";
  setTimeout(function () {
    btn.innerText = "複製代碼：" + code;
  }, 1500);
}

// 更新會員資料
function saveProfile() {
  var current = localStorage.getItem("currentUser");
  var users = getUsers();

  users[current].email = document.getElementById("email").value;
  var newPwd = document.getElementById("newPassword").value;
  if (newPwd != "") {
    users[current].password = newPwd;
    document.getElementById("newPassword").value = "";
  }

  saveUsers(users);
  alert("資料已更新");
}
