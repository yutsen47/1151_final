    (function () {
      const loginBox = document.getElementById("loginBox");
      const registerBox = document.getElementById("registerBox");
      const loginForm = document.getElementById("loginForm");
      const registerForm = document.getElementById("registerForm");
      const loginEmail = document.getElementById("loginEmail");
      const loginPassword = document.getElementById("loginPassword");
      const remember = document.getElementById("rememberMe");
      const regEmail = document.getElementById("regEmail");
      const regPhone = document.getElementById("regPhone");
      const regPassword = document.getElementById("regPassword");
      const regConfirm = document.getElementById("regPasswordConfirm");
      const agreeSync = document.getElementById("agreeSync");
      const loginButton = document.getElementById("loginSubmitBtn");
      const regButton = document.getElementById("regSubmitBtn");
      const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      const passwordPattern = /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]{8,20}$/;
      const phonePattern = /^09\d{8}$/;
      const rememberKey = "nocturneRememberedLogin";

      window.switchAuth = function (target) {
        loginBox.classList.toggle("hidden", target !== "login");
        registerBox.classList.toggle("hidden", target !== "register");
        if (target === "login") window.validateLoginForm();
        else window.validateRegisterForm();
      };
      window.togglePassword = function (id, button) {
        const input = document.getElementById(id);
        const visible = input.type === "password";
        input.type = visible ? "text" : "password";
        button.innerText = visible ? "🙈" : "👁";
        button.setAttribute("aria-pressed", String(visible));
      };
      window.validateLoginForm = function () {
        // 原已註冊的帳號不一定是 email，舊密碼也可能只有六碼。
        const account = loginEmail.value.trim();
        const password = loginPassword.value;
        const valid = account.length > 0 && account.length <= 80 &&
          password.length >= 6 && password.length <= 128;
        loginButton.disabled = !valid;
        return valid;
      };
      window.validateRegisterForm = function () {
        const email = regEmail.value.trim();
        const valid = email.length <= 80 && emailPattern.test(email) &&
          phonePattern.test(regPhone.value.trim()) && passwordPattern.test(regPassword.value) &&
          regPassword.value === regConfirm.value && agreeSync.checked;
        regButton.disabled = !valid;
        return valid;
      };
      try {
        const saved = localStorage.getItem(rememberKey);
        if (saved) { loginEmail.value = saved; remember.checked = true; }
      } catch (e) {}
      remember.addEventListener("change", function () {
        if (!remember.checked) {
          try { localStorage.removeItem(rememberKey); } catch (e) {}
        }
      });
      loginForm.addEventListener("submit", function (event) {
        if (!window.validateLoginForm()) { event.preventDefault(); return; }
        loginEmail.value = loginEmail.value.trim();
        try {
          if (remember.checked) localStorage.setItem(rememberKey, loginEmail.value);
          else localStorage.removeItem(rememberKey);
        } catch (e) {}
      });
      registerForm.addEventListener("submit", function (event) {
        if (!window.validateRegisterForm()) { event.preventDefault(); return; }
        regEmail.value = regEmail.value.trim();
        regPhone.value = regPhone.value.trim();
        document.getElementById("regUsername").value = regEmail.value;
        document.getElementById("regName").value = regEmail.value.split("@")[0];
      });
      // 自動填入帳密及瀏覽器返回頁面時重新檢查按鈕狀態。
      loginForm.addEventListener("change", window.validateLoginForm);
      registerForm.addEventListener("change", window.validateRegisterForm);
      window.addEventListener("pageshow", function () {
        window.validateLoginForm();
        window.validateRegisterForm();
      });
      window.validateLoginForm();
      window.validateRegisterForm();
    })();
(() => {
  const target = new URLSearchParams(location.search).get('next') === 'checkout'
    ? '../cart/checkout.html' : 'profile.html';
  if (demo.member()) return location.replace(target);
  if (demo.get('logout')) { demo.set('logout',false); demo.notice('#loginForm','已登出會員。'); }
  const users = demo.users();
  const lookup = value => users.find(u => u.account === value.toLowerCase());
  $('#loginForm').addEventListener('submit', async event => {
    event.preventDefault();
    if (!validateLoginForm()) return;
    const user = lookup($('#loginEmail').value.trim());
    const password = $('#loginPassword').value;
    if (!user || await demo.verifier(password,user.salt) !== user.check) {
      demo.notice('#loginForm','會員帳號或密碼錯誤。');
      return;
    }
    demo.set('member',user.id);
    location.replace(target);
  });
  $('#registerForm').addEventListener('submit', async event => {
    event.preventDefault();
    if (!validateRegisterForm()) return;
    const account = $('#regEmail').value.trim().toLowerCase();
    if (lookup(account)) return demo.notice('#registerForm','帳號或商品編號已存在，請改用其他值。');
    const salt = crypto.randomUUID();
    const check = await demo.verifier($('#regPassword').value,salt);
    users.push({id:users.length+1, account, name:account.split('@')[0], email:account, salt, check});
    demo.set('users',users);
    $('#registerForm').reset();
    demo.notice('#loginForm','註冊成功，請使用新帳號登入。');
    $('#loginEmail').value = account;
    $('#loginPassword').value = '';
    switchAuth('login');
  });
})();