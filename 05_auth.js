// Koncepcja 05: demo logowanie do intranetu (wyłącznie makieta UX na GitHub Pages).
// Na produkcji logowanie musi odbywać się po stronie serwera.
(function () {
  const SESSION_KEY = 'hossa_demo_auth';
  const DEMO_USER = 'hossaprocapital';
  const DEMO_PASS = '200200200';

  const openBtn = document.getElementById('open-login');
  const logoutBtn = document.getElementById('logout-btn');
  const dialog = document.getElementById('login-dialog');
  const form = document.getElementById('login-form');
  const errEl = document.getElementById('login-err');
  const userInput = document.getElementById('login-user');
  const passInput = document.getElementById('login-pass');

  function applyAuthState(isAuth) {
    document.body.classList.toggle('is-auth', isAuth);
    document.body.classList.toggle('is-guest', !isAuth);
  }

  function isLoggedIn() {
    return sessionStorage.getItem(SESSION_KEY) === '1';
  }

  function openLogin() {
    errEl.textContent = '';
    if (typeof dialog.showModal === 'function') dialog.showModal();
  }

  openBtn.addEventListener('click', openLogin);

  logoutBtn.addEventListener('click', function () {
    sessionStorage.removeItem(SESSION_KEY);
    applyAuthState(false);
    window.dispatchEvent(new CustomEvent('hossa:authchange', { detail: { isAuth: false } }));
  });

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    const user = userInput.value.trim();
    const pass = passInput.value;
    if (user === DEMO_USER && pass === DEMO_PASS) {
      sessionStorage.setItem(SESSION_KEY, '1');
      applyAuthState(true);
      form.reset();
      dialog.close();
      window.dispatchEvent(new CustomEvent('hossa:authchange', { detail: { isAuth: true } }));
      if (!window.location.hash || window.location.hash === '#start') window.location.hash = '#pulpit';
      return;
    }
    errEl.textContent = 'Nieprawidłowy login lub hasło.';
  });

  dialog.addEventListener('click', function (e) {
    if (e.target === dialog) dialog.close();
  });

  window.hossaAuth = { isLoggedIn: isLoggedIn, openLogin: openLogin };
  applyAuthState(isLoggedIn());
})();
