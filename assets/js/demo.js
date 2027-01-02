const demo = {
  get(key, fallback) {
    try { return JSON.parse(sessionStorage.getItem('nocturne.front.' + key)) ?? fallback; }
    catch { return fallback; }
  },
  set(key, value) {
    sessionStorage.setItem('nocturne.front.' + key, JSON.stringify(value));
  },
  notice(anchor, text, style='gray-text card') {
    const target = document.querySelector(anchor);
    const notice = document.getElementById('notice') || document.createElement('p');
    notice.id = 'notice';
    notice.className = style;
    notice.setAttribute('role','status');
    notice.textContent = text;
    target.before(notice);
  },
  users() {
    return this.get('users', []);
  },
  member() {
    return this.users().find(u => u.id === this.get('member'));
  },
  date() {
    return new Date().toLocaleString('sv-SE');
  },
  async verifier(password, salt) {
    const bytes = new TextEncoder().encode(password);
    const key = await crypto.subtle.importKey('raw', bytes, 'PBKDF2', false, ['deriveBits']);
    const bits = await crypto.subtle.deriveBits({
      name:'PBKDF2', hash:'SHA-256', salt:new TextEncoder().encode(salt), iterations:600000
    }, key, 256);
    return btoa(String.fromCharCode(...new Uint8Array(bits)));
  }
};