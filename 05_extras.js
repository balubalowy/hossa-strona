// KNRK Hossa ProCapital - loader, komunikator intranetu (kanały działów, rangi) i paleta wyszukiwania (Ctrl/⌘ + K).
// Komunikator to makieta UX: wiadomości zapisują się tylko w localStorage tej przeglądarki (klucz hossa_chat_v1).
(function () {
  /* ================= Loader ================= */
  (function runIntro() {
    const root = document.documentElement;
    if (!root.classList.contains('intro')) return;
    const loader = document.querySelector('.loader');
    if (!loader) { root.classList.add('intro-done'); return; }
    const bar = loader.querySelector('.ld-progress');
    const pct = loader.querySelector('.ld-pct');
    const isStatic = root.classList.contains('intro-static');
    const MIN = isStatic ? 400 : 1550; // czas animacji logo
    const MAX = 6000; // na wolnym łączu nie trzymamy ekranu dłużej
    const t0 = performance.now();
    let loaded = document.readyState === 'complete';
    let shown = 0;
    let leaving = false;
    window.addEventListener('load', function () { loaded = true; }, { once: true });

    function leave() {
      if (leaving) return;
      leaving = true;
      root.classList.add('intro-leave');
      setTimeout(function () {
        root.classList.add('intro-done');
        root.classList.remove('intro', 'intro-leave', 'intro-static');
        loader.setAttribute('aria-hidden', 'true');
      }, isStatic ? 300 : 500);
    }

    function tick(now) {
      const t = now - t0;
      // Do pełnego załadowania pasek dochodzi najwyżej do 90%, potem domyka się razem z animacją.
      const target = Math.min(t / MIN, loaded ? 1 : 0.9);
      shown += (target - shown) * 0.18;
      if (target === 1 && 1 - shown < 0.004) shown = 1;
      bar.style.setProperty('--p', shown.toFixed(4));
      pct.textContent = Math.round(shown * 100) + '%';
      if ((shown === 1) || t > MAX) { bar.style.setProperty('--p', 1); pct.textContent = '100%'; return void setTimeout(leave, 120); }
      requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);

    // Powrót przyciskiem „wstecz” z pamięci przeglądarki: bez ponownego intro.
    window.addEventListener('pageshow', function (e) {
      if (e.persisted) { root.classList.add('intro-done'); root.classList.remove('intro', 'intro-leave'); }
    });
  })();

  const esc = function (s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  };
  const fold = function (s) {
    return String(s).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/ł/g, 'l');
  };
  const isAuth = function () { return !!(window.hossaAuth && window.hossaAuth.isLoggedIn()); };

  /* ================= Rangi i członkowie ================= */
  // Kolejność = hierarchia (jak role „hoisted” na Discordzie): najwyższa ranga nadaje kolor nazwy i grupę na liście.
  const ROLES = {
    bot:      { name: 'Bot',                   color: '#5d6c61', hoist: true },
    prezes:   { name: 'Prezes',                color: '#8a6a12', hoist: true },
    zarzad:   { name: 'Zarząd',                color: '#304536', hoist: true },
    ki:       { name: 'Komitet Inwestycyjny',  color: '#1f4a74', hoist: true },
    dzr:      { name: 'DZR',                   color: '#6a3f78', hoist: true },
    pm:       { name: 'Zespół operacyjny',     color: '#7a4a2a', hoist: true },
    analityk: { name: 'Analityk Funduszu',     color: '#1c7844', hoist: true },
    czlonek:  { name: 'Członek',               color: '#566159', hoist: true },
    nauka:    { name: 'Nauka',     color: '#9aa79e' },
    projekty: { name: 'Projekty',  color: '#9aa79e' },
    pr:       { name: 'PR',        color: '#9aa79e' },
    marketing:{ name: 'Marketing', color: '#9aa79e' },
    finanse:  { name: 'Finanse',   color: '#9aa79e' },
    hr:       { name: 'HR',        color: '#9aa79e' }
  };
  const ROLE_ORDER = Object.keys(ROLES);

  const ME = 'me';
  const MEMBERS = {
    bot: { name: 'Hossa Bot', ini: 'HB', title: 'Polecenia: /pomoc', roles: ['bot'], st: 'on' },
    ss:  { name: 'Szymon Staśkowiak', ini: 'SS', title: 'Prezes · Członek Zarządu ds. Projektów', roles: ['prezes', 'zarzad', 'projekty'], st: 'on' },
    nw:  { name: 'Nikola Wąsowska', ini: 'NW', title: 'Członkini Zarządu ds. Finansów i Administracji', roles: ['zarzad', 'analityk', 'finanse'], st: 'on' },
    jg:  { name: 'Jan Guenther', ini: 'JG', title: 'Członek Zarządu ds. Nauki', roles: ['zarzad', 'nauka'], st: 'idle' },
    po:  { name: 'Piotr Olszewski', ini: 'PO', title: 'Członek Zarządu ds. Marketingu', roles: ['zarzad', 'marketing'], st: 'on' },
    kk:  { name: 'Kamil Kościcki', ini: 'KK', title: 'Członek Zarządu ds. PR', roles: ['zarzad', 'pr'], st: 'dnd' },
    af:  { name: 'Andreas Frączek', ini: 'AF', title: 'Członek Zarządu ds. HR', roles: ['zarzad', 'hr'], st: 'on' },
    bk:  { name: 'Bartosz Kocjan', ini: 'BK', title: 'Komitet Inwestycyjny', roles: ['ki', 'analityk'], st: 'on' },
    kb:  { name: 'Kacper Bok', ini: 'KB', title: 'Komitet Inwestycyjny', roles: ['ki'], st: 'off' },
    mj:  { name: 'Michał Janicki', ini: 'MJ', title: 'Komitet Inwestycyjny', roles: ['ki'], st: 'idle' },
    ps:  { name: 'Paweł Skrzypczak', ini: 'PS', title: 'Kierownik DZR', roles: ['dzr'], st: 'on' },
    pv:  { name: 'Patrycja Vogel', ini: 'PV', title: 'Analityczka DZR', roles: ['dzr'], st: 'off' },
    lc:  { name: 'Łukasz Chażowiec', ini: 'ŁC', title: 'Analityk DZR', roles: ['dzr'], st: 'off' },
    wm:  { name: 'Weronika Michalska', ini: 'WM', title: 'Project Manager', roles: ['pm', 'projekty'], st: 'on' },
    aj:  { name: 'Aurelia Jędrak', ini: 'AJ', title: 'Head of Brand Strategy', roles: ['pm', 'marketing'], st: 'idle' },
    bz:  { name: 'Bartosz Kozłowski', ini: 'BK', title: 'Head of Growth', roles: ['pm', 'pr'], st: 'off' },
    jp:  { name: 'Julia Pawlak', ini: 'JP', title: 'Analityczka Funduszu', roles: ['analityk', 'czlonek'], st: 'on' },
    bd:  { name: 'Bartosz Drobisz', ini: 'BD', title: 'Analityk Funduszu', roles: ['analityk', 'czlonek'], st: 'off' },
    ml:  { name: 'Mikołaj Łuczak', ini: 'MŁ', title: 'Analityk Funduszu', roles: ['analityk', 'czlonek', 'nauka'], st: 'on' },
    me:  { name: 'Konto demo', ini: 'KD', title: 'Ty · konto demonstracyjne', roles: ['czlonek'], st: 'on' }
  };

  function topRole(id) {
    const r = MEMBERS[id].roles.slice().sort(function (a, b) { return ROLE_ORDER.indexOf(a) - ROLE_ORDER.indexOf(b); });
    return r.find(function (x) { return ROLES[x].hoist; }) || 'czlonek';
  }
  function roleChip(key) {
    return '<span class="role" style="--rc:' + ROLES[key].color + '">' + esc(ROLES[key].name) + '</span>';
  }
  function avatar(id, cls) {
    const m = MEMBERS[id];
    return '<span class="avatar ' + (cls || '') + '" data-member="' + id + '" style="background:' + ROLES[topRole(id)].color + '">' + esc(m.ini) + '</span>';
  }

  /* ================= Kanały ================= */
  const CHANNELS = [
    { id: 'ogolny', name: 'ogólny', topic: 'Ogłoszenia Zarządu i sprawy całego Koła', pin: 'Kadencja 2026/2027: każdy członek Zarządu kieruje jednym działem. Pytania o dostęp do intranetu kierujcie do HR.' },
    { id: 'fundusz', name: 'fundusz-ki', topic: 'Case Studies, bramka publikacji, terminy Komitetu Inwestycyjnego', pin: 'Przed oddaniem do KI: 28-punktowa checklista, podpisy autorów, dwie daty z godziną i neutralny język (Cena modelowa, kurs, Odchylenie).' },
    { id: 'nauka', name: 'nauka', topic: 'Spotkania Środowe, newsletter, FinModel Academy', pin: 'Prelegentów na Spotkania Środowe potwierdzamy najpóźniej w poniedziałek poprzedzający wykład.' },
    { id: 'projekty', name: 'projekty', topic: 'Podcast, Najlepszy Inwestor Hossy, Hossa Biznes, wyjazdy', pin: 'Zgłoszenia na wyjazdy konferencyjne zbiera Weronika Michalska.' },
    { id: 'pr', name: 'pr', topic: 'Partnerzy, sponsoring, oferty staży', pin: 'Oferty staży wrzucamy w formacie: firma · stanowisko · termin · link.' },
    { id: 'marketing', name: 'marketing', topic: 'Social media, identyfikacja wizualna, promocja wydarzeń', pin: 'Szablony grafik są w folderze działu. Publikacje o Funduszu przechodzą przez neutralny język Słownika.' },
    { id: 'finanse', name: 'finanse', topic: 'Budżet działów, umowy, darowizny', pin: 'Rozliczenia kosztów wydarzeń składamy do Finansów w ciągu 7 dni od wydarzenia.' },
    { id: 'hr', name: 'hr', topic: 'Rekrutacja, onboarding, integracja', pin: 'Nowe osoby: przedstawcie się na #ogólny i dołączcie do kanału swojego działu.' }
  ];
  const LEADS = { nauka: 'jg', projekty: 'ss', pr: 'kk', marketing: 'po', finanse: 'nw', hr: 'af', fundusz: 'bk', ogolny: 'ss' };

  // Wiadomości przykładowe: d = ile dni temu, t = godzina.
  const SEED = {
    ogolny: [
      ['ss', 2, '18:05', 'Dzień dobry wszystkim. Podsumowanie spotkania Zarządu jest w dokumentach Koła, najważniejsze punkty wrzucę też tutaj.'],
      ['af', 1, '10:12', 'Przypomnienie: kto jeszcze nie uzupełnił profilu w intranecie, niech to zrobi do piątku.', { '👍': ['ss', 'nw', 'po'] }],
      ['nw', 0, '09:40', 'Budżety działów na kolejny miesiąc: proszę liderów o potwierdzenie kwot w kanale #finanse.']
    ],
    fundusz: [
      ['bk', 1, '16:20', 'Na najbliższe posiedzenie KI mamy 3 wyceny do sprawdzenia. Autorzy, proszę o komplet załączników dzień przed terminem.'],
      ['ps', 1, '16:48', 'DZR dorzuci przegląd założeń WACC i stress test stopy wzrostu g do każdej z nich.', { '✓': ['bk', 'mj'] }],
      ['jp', 0, '08:55', 'Aktualizacja modelu po wynikach kwartalnych gotowa, zostało tylko oświadczenie o stanie posiadania.'],
      ['mj', 0, '09:30', '@Julia Pawlak dzięki, zerknę dziś wieczorem. Pamiętaj o historii 12 miesięcy w tabeli.']
    ],
    nauka: [
      ['jg', 2, '12:00', 'Plan Spotkań Środowych do końca semestru jest gotowy. Brakuje nam jeszcze jednego prelegenta z obszaru rynku długu.'],
      ['ml', 1, '20:14', 'Mogę przygotować krótki warsztat z budowy WACC na podstawie zadań z FinModel Academy.', { '👍': ['jg'] }],
      ['jg', 0, '08:10', 'Świetnie, wpisuję na listę. Newsletter wychodzi w czwartek, materiały proszę do środy.']
    ],
    projekty: [
      ['wm', 1, '14:30', 'Lista zgłoszeń na wyjazd konferencyjny jest otwarta do końca tygodnia.'],
      ['ss', 0, '11:05', 'Nagrywamy kolejny odcinek podcastu. Szukamy osoby do przygotowania pytań.', { '👀': ['wm', 'ml'] }]
    ],
    pr: [
      ['kk', 1, '13:15', 'Rozmowy z partnerami na kolejny semestr trwają. Aktualizacja statusu po spotkaniu w przyszłym tygodniu.']
    ],
    marketing: [
      ['po', 1, '17:40', 'Nowe szablony grafik na Spotkania Środowe są w folderze działu.'],
      ['aj', 0, '10:02', 'Prośba: zapowiedzi wydarzeń wysyłajcie z wyprzedzeniem minimum 5 dni.']
    ],
    finanse: [
      ['nw', 1, '09:00', 'Proszę o rozliczenie kosztów ostatniego wydarzenia, faktury do mnie.']
    ],
    hr: [
      ['af', 2, '15:00', 'Onboarding nowych członków: spotkanie w przyszły wtorek, sala zostanie potwierdzona.'],
      ['af', 0, '12:20', 'Uzupełniona lista opiekunów dla nowych osób w działach.', { '✓': ['ss'] }]
    ]
  };

  /* ================= Stan (localStorage) ================= */
  const KEY = 'hossa_chat_v1';
  let state = load();

  function load() {
    let s = null;
    try { s = JSON.parse(localStorage.getItem(KEY) || 'null'); } catch (e) { s = null; }
    if (s && s.v === 1) return s;
    s = { v: 1, msgs: {}, read: {} };
    const today = new Date();
    let n = 0;
    Object.keys(SEED).forEach(function (ch) {
      s.msgs[ch] = SEED[ch].map(function (m) {
        const d = new Date(today);
        d.setDate(d.getDate() - m[1]);
        const hm = m[2].split(':');
        d.setHours(+hm[0], +hm[1], 0, 0);
        const reacts = {};
        Object.keys(m[4] || {}).forEach(function (k) { reacts[k] = m[4][k].slice(); });
        return { id: 's' + (n++), a: m[0], ts: Math.min(d.getTime(), Date.now() - 60000), text: m[3], r: reacts };
      });
      // Starsze wiadomości oznaczamy jako przeczytane, dzisiejsze zostają nieprzeczytane.
      const start = new Date(today); start.setHours(0, 0, 0, 0);
      s.read[ch] = start.getTime();
    });
    return s;
  }
  function save() {
    try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) { /* brak miejsca lub tryb prywatny */ }
  }
  function unread(ch) {
    const last = state.read[ch] || 0;
    return (state.msgs[ch] || []).filter(function (m) { return m.ts > last && m.a !== ME; }).length;
  }

  /* ================= Formatowanie ================= */
  const MONTHS = ['stycznia', 'lutego', 'marca', 'kwietnia', 'maja', 'czerwca', 'lipca', 'sierpnia', 'września', 'października', 'listopada', 'grudnia'];
  function dayLabel(ts) {
    const d = new Date(ts); const t = new Date();
    const diff = Math.round((new Date(t.getFullYear(), t.getMonth(), t.getDate()) - new Date(d.getFullYear(), d.getMonth(), d.getDate())) / 864e5);
    if (diff === 0) return 'Dziś';
    if (diff === 1) return 'Wczoraj';
    return d.getDate() + ' ' + MONTHS[d.getMonth()];
  }
  function hm(ts) {
    const d = new Date(ts);
    return String(d.getHours()).padStart(2, '0') + ':' + String(d.getMinutes()).padStart(2, '0');
  }
  function fmtText(t) {
    let h = esc(t);
    h = h.replace(/`([^`]+)`/g, '<code>$1</code>');
    Object.keys(MEMBERS).forEach(function (id) {
      const at = '@' + esc(MEMBERS[id].name);
      if (h.indexOf(at) !== -1) h = h.split(at).join('<span class="at">' + at + '</span>');
    });
    h = h.replace(/(^|\s)#([a-zęóąśłżźćń-]+)/gi, function (all, sp, name) {
      return CHANNELS.some(function (c) { return c.name === name; }) ? sp + '<span class="at">#' + name + '</span>' : all;
    });
    return h;
  }

  /* ================= Hossa Bot: polecenia oparte na danych ze strony ================= */
  const COMMANDS = [
    ['/pomoc', 'Lista poleceń'],
    ['/portfel', 'Skład portfela Funduszu'],
    ['/case', 'Case Study spółki, np. /case TXT'],
    ['/kto', 'Kto jest teraz online'],
    ['/rangi', 'Rangi w Kole i ich kolejność']
  ];
  function txt(el) { return el ? el.textContent.trim() : ''; }

  function botReply(cmd, arg) {
    if (cmd === '/pomoc') {
      return { text: 'Dostępne polecenia:', card: '<table>' + COMMANDS.map(function (c) { return '<tr><td><code>' + c[0] + '</code></td><td>' + esc(c[1]) + '</td></tr>'; }).join('') + '</table>' };
    }
    if (cmd === '/portfel') {
      const rows = document.querySelectorAll('#panel-positions .vrow:not(.vrow--head)');
      const body = Array.prototype.map.call(rows, function (r) {
        const dev = r.querySelector('.dev');
        return '<tr><td>' + esc(txt(r.querySelector('.co'))) + '</td><td>' + esc(txt(r.querySelectorAll('.num')[0])) +
          (dev ? ' · <span class="' + (dev.classList.contains('dev--neg') ? 'neg' : 'pos') + '">' + esc(txt(dev)) + '</span>' : '') + '</td></tr>';
      }).join('');
      return { text: 'Skład portfela (udział · zwrot):', card: '<table>' + body + '</table><small>Źródło: zakładka Fundusz → Lista pozycji.</small>' };
    }
    if (cmd === '/case') {
      const tk = (arg || '').toUpperCase();
      const rows = Array.prototype.slice.call(document.querySelectorAll('#val-index .vrow:not(.vrow--head)'));
      const row = rows.find(function (r) { return txt(r.querySelector('.tkr')) === tk; });
      if (!row) {
        return { text: 'Nie znam tickera „' + (arg || '') + '”. Dostępne: ' + rows.map(function (r) { return txt(r.querySelector('.tkr')); }).join(', ') + '.' };
      }
      const name = txt(row.querySelector('.co')).replace(tk, '').trim();
      const cells = row.querySelectorAll('.num');
      const dev = row.querySelector('.dev');
      return {
        text: 'Case Study: ' + name + ' (' + tk + ')',
        card: '<table><tr><td>Kurs</td><td>' + esc(txt(cells[0])) + '</td></tr><tr><td>Cena modelowa</td><td>' + esc(txt(cells[1])) +
          '</td></tr><tr><td>Odchylenie</td><td class="' + (dev.classList.contains('dev--neg') ? 'neg' : 'pos') + '">' + esc(txt(dev)) +
          '</td></tr><tr><td>Analityk</td><td>' + esc(txt(row.querySelectorAll('.sub')[1])) + '</td></tr></table><small><a href="' + row.getAttribute('href') + '">Otwórz pełne Case Study →</a> Materiał edukacyjny, nie stanowi rekomendacji.</small>'
      };
    }
    if (cmd === '/kto') {
      const on = Object.keys(MEMBERS).filter(function (id) { return MEMBERS[id].st !== 'off' && id !== 'bot'; });
      return { text: 'Online (' + on.length + '): ' + on.map(function (id) { return MEMBERS[id].name; }).join(', ') + '.' };
    }
    if (cmd === '/rangi') {
      return { text: 'Rangi od najwyższej:', card: '<p style="display:flex;flex-wrap:wrap;gap:4px">' + ROLE_ORDER.filter(function (k) { return ROLES[k].hoist && k !== 'bot'; }).map(roleChip).join('') + '</p><small>Rangi działów: ' + ['nauka', 'projekty', 'pr', 'marketing', 'finanse', 'hr'].map(function (k) { return ROLES[k].name; }).join(', ') + '.</small>' };
    }
    return { text: 'Nie znam polecenia ' + cmd + '. Wpisz /pomoc.' };
  }

  /* ================= Komponent czatu ================= */
  const instances = [];

  function Chat(el) {
    this.el = el;
    this.full = el.classList.contains('chat--full');
    this.ch = el.dataset.channel || 'ogolny';
    this.render();
    instances.push(this);
  }

  Chat.prototype.render = function () {
    const self = this;
    const channelsHtml = this.full
      ? '<aside class="chat-channels"><h4>Kanały</h4><div class="chan-list"></div>' +
        '<div class="chat-me"><span class="av-wrap">' + avatar(ME) + '<i class="presence on"></i></span><div><strong>' + esc(MEMBERS[ME].name) + '</strong><span>' + esc(ROLES[topRole(ME)].name) + '</span></div></div></aside>'
      : '';
    this.el.innerHTML = channelsHtml +
      '<div class="chat-main">' +
        '<header class="chat-head"><h3></h3><p></p>' +
          (this.full ? '<select class="chan-select" aria-label="Kanał">' + CHANNELS.map(function (c) { return '<option value="' + c.id + '">#' + esc(c.name) + '</option>'; }).join('') + '</select>' : '') +
        '</header>' +
        '<div class="chat-pin"><b>Przypięte</b><span></span></div>' +
        '<div class="chat-log" role="log" aria-live="polite"></div>' +
        '<div class="typing" aria-live="polite"></div>' +
        '<form class="chat-compose"><textarea rows="1" aria-label="Wiadomość"></textarea><button class="btn btn-dark" type="submit">Wyślij</button><div class="cmd-hint" hidden></div></form>' +
      '</div>' +
      '<aside class="chat-members" aria-label="Członkowie kanału"></aside>';

    this.log = this.el.querySelector('.chat-log');
    this.input = this.el.querySelector('textarea');
    this.hint = this.el.querySelector('.cmd-hint');
    this.typingEl = this.el.querySelector('.typing');

    const sel = this.el.querySelector('.chan-select');
    if (sel) sel.addEventListener('change', function () { self.switchTo(sel.value); });
    this.el.querySelector('form').addEventListener('submit', function (e) { e.preventDefault(); self.send(); });
    this.input.addEventListener('keydown', function (e) {
      if (!self.hint.hidden && (e.key === 'Tab' || (e.key === 'Enter' && !e.shiftKey))) {
        const first = self.hint.querySelector('div');
        if (first && self.input.value.indexOf(' ') === -1) { e.preventDefault(); self.input.value = first.dataset.cmd + ' '; self.updateHint(); return; }
      }
      if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); self.send(); }
    });
    this.input.addEventListener('input', function () {
      self.input.style.height = 'auto';
      self.input.style.height = Math.min(self.input.scrollHeight + 2, 140) + 'px';
      self.updateHint();
    });
    this.hint.addEventListener('mousedown', function (e) {
      const row = e.target.closest('[data-cmd]');
      if (!row) return;
      e.preventDefault();
      self.input.value = row.dataset.cmd + ' ';
      self.updateHint();
      self.input.focus();
    });
    this.el.addEventListener('click', function (e) {
      const chan = e.target.closest('.chan');
      if (chan) { self.switchTo(chan.dataset.ch); return; }
      const react = e.target.closest('[data-react]');
      if (react) { toggleReact(self.ch, react.dataset.msg, react.dataset.react); return; }
      const who = e.target.closest('[data-member]');
      if (who) { showProfile(who.dataset.member, who); }
    });
    this.switchTo(this.ch, true);
  };

  Chat.prototype.updateHint = function () {
    const v = this.input.value;
    if (v.charAt(0) !== '/' || v.indexOf(' ') !== -1) { this.hint.hidden = true; return; }
    const list = COMMANDS.filter(function (c) { return c[0].indexOf(v) === 0; });
    this.hint.hidden = !list.length;
    this.hint.innerHTML = list.map(function (c) { return '<div data-cmd="' + c[0] + '"><code>' + c[0] + '</code><span>' + esc(c[1]) + '</span></div>'; }).join('');
  };

  Chat.prototype.switchTo = function (ch, initial) {
    this.ch = ch;
    const c = CHANNELS.find(function (x) { return x.id === ch; });
    this.el.querySelector('.chat-head h3').innerHTML = '<span class="hash">#</span>' + esc(c.name);
    this.el.querySelector('.chat-head p').textContent = c.topic;
    this.el.querySelector('.chat-pin span').textContent = c.pin;
    this.input.placeholder = 'Napisz na #' + c.name + ' (Enter wysyła, / polecenia)';
    this.typingEl.innerHTML = '';
    const sel = this.el.querySelector('.chan-select');
    if (sel) sel.value = ch;
    this.drawLog();
    this.drawMembers();
    if (!initial || this.isVisible()) markRead(ch);
    refreshAll();
  };

  Chat.prototype.isVisible = function () { return this.el.offsetParent !== null; };

  Chat.prototype.drawChannels = function () {
    if (!this.full) return;
    const self = this;
    this.el.querySelector('.chan-list').innerHTML = CHANNELS.map(function (c) {
      const u = c.id === self.ch ? 0 : unread(c.id);
      return '<button type="button" class="chan' + (c.id === self.ch ? ' active' : '') + (u ? ' unread' : '') + '" data-ch="' + c.id + '"><span class="hash">#</span>' + esc(c.name) + (u ? '<span class="cbadge">' + u + '</span>' : '') + '</button>';
    }).join('');
  };

  Chat.prototype.drawLog = function () {
    const msgs = state.msgs[this.ch] || [];
    let html = '';
    let prev = null;
    msgs.forEach(function (m) {
      const day = dayLabel(m.ts);
      if (!prev || dayLabel(prev.ts) !== day) { html += '<div class="day-sep">' + day + '</div>'; prev = null; }
      const cont = prev && prev.a === m.a && m.ts - prev.ts < 6 * 60000;
      const mem = MEMBERS[m.a];
      const tr = topRole(m.a);
      const mention = m.text.indexOf('@' + MEMBERS[ME].name) !== -1;
      const reacts = Object.keys(m.r || {}).filter(function (k) { return m.r[k].length; }).map(function (k) {
        return '<button type="button" class="react' + (m.r[k].indexOf(ME) !== -1 ? ' mine' : '') + '" data-react="' + k + '" data-msg="' + m.id + '" title="' + esc(m.r[k].map(function (id) { return MEMBERS[id].name; }).join(', ')) + '">' + k + ' ' + m.r[k].length + '</button>';
      }).join('');
      html += '<article class="msg' + (cont ? ' msg--cont' : '') + (mention ? ' msg--mention' : '') + '">' +
        avatar(m.a, 'msg-av') +
        '<div>' +
          (cont ? '' : '<div class="msg-meta"><button type="button" class="msg-name" data-member="' + m.a + '" style="color:' + ROLES[tr].color + '">' + esc(mem.name) + '</button>' + roleChip(tr) + '<time class="msg-time">' + hm(m.ts) + '</time></div>') +
          '<div class="msg-text">' + fmtText(m.text) + '</div>' +
          (m.card ? '<div class="msg-card">' + m.card + '</div>' : '') +
          (reacts ? '<div class="reacts">' + reacts + '</div>' : '') +
        '</div>' +
        '<div class="msg-tools">' + ['👍', '✓', '👀'].map(function (k) { return '<button type="button" data-react="' + k + '" data-msg="' + m.id + '" aria-label="Reakcja ' + k + '">' + k + '</button>'; }).join('') + '</div>' +
      '</article>';
      prev = m;
    });
    this.log.innerHTML = html;
    this.log.style.scrollBehavior = 'auto';
    this.log.scrollTop = this.log.scrollHeight;
    this.log.style.scrollBehavior = '';
  };

  Chat.prototype.drawMembers = function () {
    const ids = Object.keys(MEMBERS);
    const groups = {};
    const offline = [];
    ids.forEach(function (id) {
      if (MEMBERS[id].st === 'off') { offline.push(id); return; }
      const r = topRole(id);
      (groups[r] = groups[r] || []).push(id);
    });
    const row = function (id) {
      const m = MEMBERS[id];
      return '<button type="button" class="member' + (m.st === 'off' ? ' off' : '') + '" data-member="' + id + '"><span class="av-wrap">' + avatar(id) + '<i class="presence ' + m.st + '"></i></span><span><strong style="color:' + ROLES[topRole(id)].color + '">' + esc(m.name) + '</strong><small>' + esc(m.title) + '</small></span></button>';
    };
    let html = '';
    ROLE_ORDER.forEach(function (r) {
      if (!groups[r]) return;
      html += '<h4>' + esc(ROLES[r].name) + ' · ' + groups[r].length + '</h4>' + groups[r].map(row).join('');
    });
    html += '<h4>Offline · ' + offline.length + '</h4>' + offline.map(row).join('');
    this.el.querySelector('.chat-members').innerHTML = html;
  };

  Chat.prototype.send = function () {
    const text = this.input.value.trim();
    if (!text) return;
    const ch = this.ch;
    this.input.value = '';
    this.input.style.height = '';
    this.hint.hidden = true;
    push(ch, { a: ME, text: text });
    if (text.charAt(0) === '/') {
      const parts = text.split(/\s+/);
      const reply = botReply(parts[0].toLowerCase(), parts[1]);
      setTimeout(function () { push(ch, { a: 'bot', text: reply.text, card: reply.card }); }, 350);
      return;
    }
    simulateReply(ch);
  };

  function push(ch, m) {
    m.id = 'u' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
    m.ts = Date.now();
    m.r = {};
    (state.msgs[ch] = state.msgs[ch] || []).push(m);
    if (state.msgs[ch].length > 200) state.msgs[ch] = state.msgs[ch].slice(-200);
    instances.forEach(function (c) { if (c.ch === ch && c.isVisible()) markRead(ch); });
    save();
    instances.forEach(function (c) { if (c.ch === ch) c.drawLog(); });
    refreshAll();
  }

  function toggleReact(ch, id, k) {
    const m = (state.msgs[ch] || []).find(function (x) { return x.id === id; });
    if (!m) return;
    m.r = m.r || {};
    const list = m.r[k] = m.r[k] || [];
    const i = list.indexOf(ME);
    if (i === -1) list.push(ME); else list.splice(i, 1);
    save();
    instances.forEach(function (c) { if (c.ch === ch) c.drawLog(); });
  }

  // Lider działu „pisze…” i odpowiada krótkim potwierdzeniem (makieta).
  const ACKS = [
    'Dzięki, zapisane. Wrócę z odpowiedzią po spotkaniu działu.',
    'Przyjęte. Dopiszę to do planu na ten tydzień.',
    'Dzięki za info, przekażę dalej.',
    'Jasne, zajmę się tym jutro rano.'
  ];
  let replyTimer = null;
  function simulateReply(ch) {
    const lead = LEADS[ch];
    if (!lead || replyTimer) return;
    const name = MEMBERS[lead].name;
    setTimeout(function () {
      instances.forEach(function (c) { if (c.ch === ch) c.typingEl.innerHTML = '<i></i><i></i><i></i>' + esc(name) + ' pisze…'; });
    }, 700);
    replyTimer = setTimeout(function () {
      replyTimer = null;
      instances.forEach(function (c) { if (c.ch === ch) c.typingEl.innerHTML = ''; });
      push(ch, { a: lead, text: ACKS[Math.floor(Math.random() * ACKS.length)] });
    }, 2600);
  }

  function markRead(ch) {
    state.read[ch] = Date.now();
    save();
  }

  /* ================= Karta profilu ================= */
  let profileEl = null;
  function closeProfile() { if (profileEl) { profileEl.remove(); profileEl = null; } }
  function showProfile(id, anchor) {
    closeProfile();
    const m = MEMBERS[id];
    const sorted = m.roles.slice().sort(function (a, b) { return ROLE_ORDER.indexOf(a) - ROLE_ORDER.indexOf(b); });
    const status = { on: 'Online', idle: 'Zaraz wracam', dnd: 'Nie przeszkadzać', off: 'Offline' }[m.st];
    profileEl = document.createElement('div');
    profileEl.className = 'profile';
    profileEl.setAttribute('role', 'dialog');
    profileEl.setAttribute('aria-label', 'Profil: ' + m.name);
    profileEl.innerHTML = '<div class="profile-band"></div><div class="profile-body">' + avatar(id) +
      '<h5>' + esc(m.name) + '</h5><p>' + esc(m.title) + '</p>' +
      '<h6>Status</h6><p>' + status + '</p>' +
      '<h6>Rangi · ' + sorted.length + '</h6><div class="profile-roles">' + sorted.map(roleChip).join('') + '</div></div>';
    document.body.appendChild(profileEl);
    profileY = window.scrollY;
    const r = anchor.getBoundingClientRect();
    const w = 290;
    let left = r.right + 12;
    if (left + w > window.innerWidth - 12) left = Math.max(12, r.left - w - 12);
    let top = Math.min(r.top, window.innerHeight - profileEl.offsetHeight - 12);
    profileEl.style.left = left + 'px';
    profileEl.style.top = Math.max(12, top) + 'px';
  }
  document.addEventListener('mousedown', function (e) {
    if (profileEl && !profileEl.contains(e.target) && !e.target.closest('[data-member]')) closeProfile();
  });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeProfile(); });
  let profileY = 0;
  window.addEventListener('scroll', function () {
    if (profileEl && Math.abs(window.scrollY - profileY) > 60) closeProfile();
  }, { passive: true });

  /* ================= Liczniki nieprzeczytanych ================= */
  function refreshAll() {
    instances.forEach(function (c) { c.drawChannels(); });
    const total = CHANNELS.reduce(function (s, c) { return s + unread(c.id); }, 0);
    const tab = document.querySelector('.nav-tabs a[data-tab="komunikator"]');
    if (tab) {
      let b = tab.querySelector('.nbadge');
      if (total && !b) { b = document.createElement('span'); b.className = 'nbadge'; tab.appendChild(b); }
      if (b) { if (total) b.textContent = total; else b.remove(); }
    }
    document.querySelectorAll('[data-unread]').forEach(function (el) {
      const n = el.dataset.unread === 'all' ? total : unread(el.dataset.unread);
      el.hidden = !n;
      el.textContent = n + ' nowe';
    });
  }

  // Po zmianie widoku: kanał widoczny na ekranie staje się przeczytany.
  function onRoute() {
    setTimeout(function () {
      instances.forEach(function (c) {
        if (c.isVisible()) { markRead(c.ch); c.drawLog(); }
      });
      refreshAll();
    }, 0);
  }

  document.querySelectorAll('.chat').forEach(function (el) { new Chat(el); });
  window.addEventListener('hashchange', onRoute);
  window.addEventListener('hossa:authchange', onRoute);
  onRoute();

  /* ================= Paleta wyszukiwania (Ctrl/⌘ + K) ================= */
  const pal = document.createElement('dialog');
  pal.className = 'palette';
  pal.setAttribute('aria-label', 'Szukaj na stronie');
  pal.innerHTML = '<input class="palette-input" type="search" placeholder="Szukaj działu, sekcji, spółki, osoby lub kanału…" aria-label="Szukaj" autocomplete="off" />' +
    '<div class="palette-list" role="listbox"></div>' +
    '<div class="palette-foot"><span><kbd>↑</kbd> <kbd>↓</kbd> wybór</span><span><kbd>Enter</kbd> otwórz</span><span><kbd>Esc</kbd> zamknij</span></div>';
  document.body.appendChild(pal);
  const palInput = pal.querySelector('input');
  const palList = pal.querySelector('.palette-list');
  let palItems = [];
  let palSel = 0;

  function buildIndex() {
    const items = [];
    const auth = isAuth();
    document.querySelectorAll('.nav-tabs a[data-tab]').forEach(function (a) {
      if (a.classList.contains('intranet-only') && !auth) return;
      items.push({ g: 'Działy', label: a.firstChild.textContent.trim(), meta: a.classList.contains('intranet-only') ? 'Intranet' : 'Strona', href: a.getAttribute('href') });
    });
    document.querySelectorAll('.view').forEach(function (v) {
      if (v.classList.contains('intranet-only') && !auth) return;
      const viewName = (document.querySelector('.nav-tabs a[data-tab="' + v.dataset.view + '"]') || {}).textContent || '';
      v.querySelectorAll('section[id]').forEach(function (s) {
        const h = s.querySelector('.h2');
        if (h) items.push({ g: 'Sekcje', label: h.textContent.trim(), meta: viewName.replace(/\d+/g, '').trim(), href: '#' + s.id });
      });
    });
    document.querySelectorAll('#val-index a.vrow').forEach(function (r) {
      items.push({ g: 'Case Study', label: txt(r.querySelector('.co')), meta: 'Odchylenie ' + txt(r.querySelector('.dev')), href: r.getAttribute('href') });
    });
    const seen = {};
    document.querySelectorAll('.person').forEach(function (p) {
      const n = txt(p.querySelector('strong'));
      if (seen[n]) return;
      seen[n] = 1;
      const v = p.closest('.view');
      items.push({ g: 'Ludzie', label: n, meta: txt(p.querySelector('div span')), href: '#' + (v ? v.dataset.view : 'start') });
    });
    if (auth) {
      CHANNELS.forEach(function (c) { items.push({ g: 'Kanały', label: '#' + c.name, meta: c.topic, ch: c.id, href: '#komunikator' }); });
    }
    items.push({ g: 'Inne', label: 'FinModel Academy', meta: 'Kurs wyceny', href: 'akademia/' });
    return items;
  }

  function drawPalette() {
    const q = fold(palInput.value.trim());
    const all = buildIndex();
    palItems = q ? all.filter(function (i) { return fold(i.label + ' ' + i.meta).indexOf(q) !== -1; }) : all.filter(function (i) { return i.g === 'Działy' || i.g === 'Kanały'; });
    palItems = palItems.slice(0, 40);
    palSel = Math.min(palSel, Math.max(0, palItems.length - 1));
    if (!palItems.length) { palList.innerHTML = '<div class="palette-empty">Brak wyników dla „' + esc(palInput.value) + '”.</div>'; return; }
    let g = '';
    palList.innerHTML = palItems.map(function (it, i) {
      const head = it.g !== g ? '<div class="palette-group">' + esc(it.g) + '</div>' : '';
      g = it.g;
      return head + '<div class="palette-item' + (i === palSel ? ' sel' : '') + '" role="option" data-i="' + i + '"><strong>' + esc(it.label) + '</strong><span>' + esc(it.meta) + '</span></div>';
    }).join('');
    const sel = palList.querySelector('.sel');
    if (sel) sel.scrollIntoView({ block: 'nearest' });
  }

  function go(it) {
    pal.close();
    if (it.ch) {
      const full = instances.find(function (c) { return c.full; });
      if (full) full.switchTo(it.ch);
    }
    if (it.href.charAt(0) === '#') {
      if (window.location.hash === it.href) window.dispatchEvent(new HashChangeEvent('hashchange'));
      else window.location.hash = it.href;
    } else {
      window.location.href = it.href;
    }
  }

  function openPalette() {
    palInput.value = '';
    palSel = 0;
    drawPalette();
    pal.showModal();
    palInput.focus();
  }
  window.hossaPalette = openPalette;

  palInput.addEventListener('input', function () { palSel = 0; drawPalette(); });
  palInput.addEventListener('keydown', function (e) {
    if (e.key === 'ArrowDown') { e.preventDefault(); palSel = Math.min(palSel + 1, palItems.length - 1); drawPalette(); }
    if (e.key === 'ArrowUp') { e.preventDefault(); palSel = Math.max(palSel - 1, 0); drawPalette(); }
    if (e.key === 'Enter' && palItems[palSel]) { e.preventDefault(); go(palItems[palSel]); }
  });
  palList.addEventListener('click', function (e) {
    const row = e.target.closest('[data-i]');
    if (row) go(palItems[+row.dataset.i]);
  });
  pal.addEventListener('click', function (e) { if (e.target === pal) pal.close(); });
  document.addEventListener('keydown', function (e) {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      if (pal.open) pal.close(); else openPalette();
    }
  });
  const btn = document.getElementById('open-search');
  if (btn) {
    if (!/Mac|iPhone|iPad/.test(navigator.platform)) btn.querySelector('kbd').textContent = 'Ctrl K';
    btn.addEventListener('click', openPalette);
  }
})();
