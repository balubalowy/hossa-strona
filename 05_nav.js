// Koncepcja 05: routing zakładek działów po #hash + menu mobilne + blokada intranetu.
(function () {
  const DEFAULT_VIEW = 'start';
  const views = document.querySelectorAll('.view');
  const tabs = document.querySelectorAll('.nav-tabs a[data-tab]');
  const burger = document.getElementById('nav-burger');
  const tabsNav = document.getElementById('nav-tabs');

  function resolveTarget(hash) {
    const id = hash.replace('#', '');
    if (!id) return { view: DEFAULT_VIEW, anchor: null };
    const viewEl = document.querySelector('.view[data-view="' + id + '"]');
    if (viewEl) return { view: id, anchor: null, viewEl: viewEl };

    const anchor = document.getElementById(id);
    const parentView = anchor ? anchor.closest('.view') : null;
    if (parentView) return { view: parentView.dataset.view, anchor: anchor, viewEl: parentView };
    return { view: DEFAULT_VIEW, anchor: null };
  }

  function showView(name) {
    views.forEach(function (v) { v.hidden = v.dataset.view !== name; });
    document.body.classList.toggle('in-fund', name === 'fundusz');
    tabs.forEach(function (t) {
      const isActive = t.dataset.tab === name;
      t.classList.toggle('active', isActive);
      if (isActive) t.setAttribute('aria-current', 'page');
      else t.removeAttribute('aria-current');
    });
  }

  function route() {
    const target = resolveTarget(window.location.hash);
    const isRestricted = target.viewEl && target.viewEl.classList.contains('intranet-only');
    if (isRestricted && window.hossaAuth && !window.hossaAuth.isLoggedIn()) {
      showView(DEFAULT_VIEW);
      closeMenu();
      window.hossaAuth.openLogin();
      return;
    }

    showView(target.view);
    closeMenu();
    if (target.anchor) target.anchor.scrollIntoView();
    else window.scrollTo(0, 0);
  }

  function closeMenu() {
    tabsNav.classList.remove('open');
    burger.setAttribute('aria-expanded', 'false');
  }

  burger.addEventListener('click', function () {
    const isOpen = tabsNav.classList.toggle('open');
    burger.setAttribute('aria-expanded', String(isOpen));
  });

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') closeMenu();
  });

  window.addEventListener('hossa:authchange', function (e) {
    if (!e.detail.isAuth) {
      const target = resolveTarget(window.location.hash);
      if (target.viewEl && target.viewEl.classList.contains('intranet-only')) {
        window.location.hash = '#' + DEFAULT_VIEW;
      }
    }
  });

  window.addEventListener('hashchange', route);
  route();
})();
