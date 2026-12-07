// Koncepcja 05: logika widoku Funduszu (Case Studies, lista pozycji, sortowanie, wykres, IBAN).
(function () {
  const SVG_NS = 'http://www.w3.org/2000/svg';

  /* ---------- Przełącznik: Case Studies / Lista pozycji ---------- */
  function initModes() {
    const modeTabs = document.querySelectorAll('.m-tab');
    const panelCases = document.getElementById('panel-cases');
    const panelPositions = document.getElementById('panel-positions');

    modeTabs.forEach(function (tab) {
      tab.addEventListener('click', function () {
        const isCases = tab.dataset.mode === 'cases';
        modeTabs.forEach(function (t) {
          const active = t === tab;
          t.classList.toggle('active', active);
          t.setAttribute('aria-selected', String(active));
        });
        panelCases.hidden = !isCases;
        panelPositions.hidden = isCases;
      });
    });
  }

  /* ---------- Filtr i sortowanie Case Studies ---------- */
  function initFilterAndSort() {
    const index = document.getElementById('val-index');
    const emptyState = document.getElementById('val-empty');
    const filterTabs = document.querySelectorAll('.f-tab');
    const sortBtn = document.getElementById('sort-dev');
    let sortDesc = true;

    filterTabs.forEach(function (tab) {
      tab.addEventListener('click', function () {
        filterTabs.forEach(function (t) { t.classList.toggle('active', t === tab); });
        const filter = tab.dataset.f;
        let visibleCount = 0;
        index.querySelectorAll('.vrow:not(.vrow--head)').forEach(function (row) {
          const tags = (row.dataset.tags || '').split(' ');
          const isVisible = filter === 'all' || tags.indexOf(filter) !== -1;
          row.hidden = !isVisible;
          if (isVisible) visibleCount++;
        });
        emptyState.hidden = visibleCount > 0;
      });
    });

    sortBtn.addEventListener('click', function () {
      sortDesc = !sortDesc;
      sortBtn.textContent = 'Sortuj wg odchylenia ' + (sortDesc ? '↓' : '↑');
      const rows = Array.from(index.querySelectorAll('.vrow:not(.vrow--head)'));
      rows.sort(function (a, b) {
        const da = parseFloat(a.dataset.dev || '0');
        const db = parseFloat(b.dataset.dev || '0');
        return sortDesc ? db - da : da - db;
      });
      rows.forEach(function (r) { index.insertBefore(r, emptyState); });
    });
  }

  /* ---------- Wykres: portfel vs benchmark ---------- */
  function readSeries() {
    const raw = document.getElementById('perf-data');
    if (!raw) return { status: 'empty' };
    try {
      const data = JSON.parse(raw.textContent);
      return Array.isArray(data.portfolio) && data.portfolio.length > 1
        ? { status: 'ok', data: data }
        : { status: 'empty' };
    } catch (err) {
      return { status: 'error' };
    }
  }

  function toPoints(values, min, max, width, height) {
    const range = max - min || 1;
    const step = width / (values.length - 1);
    return values.map(function (v, i) {
      return (i * step).toFixed(1) + ',' + (height - ((v - min) / range) * (height - 12) - 6).toFixed(1);
    }).join(' ');
  }

  function makeLine(points, color, dashed) {
    const line = document.createElementNS(SVG_NS, 'polyline');
    line.setAttribute('points', points);
    line.setAttribute('fill', 'none');
    line.setAttribute('stroke', color);
    line.setAttribute('stroke-width', dashed ? '1.5' : '2.4');
    if (dashed) line.setAttribute('stroke-dasharray', '4 4');
    return line;
  }

  function renderChart(container, data) {
    const bench = Array.isArray(data.benchmark) ? data.benchmark : [];
    const all = data.portfolio.concat(bench);
    const min = Math.min.apply(null, all);
    const max = Math.max.apply(null, all);
    const svg = document.createElementNS(SVG_NS, 'svg');
    svg.setAttribute('viewBox', '0 0 460 140');
    svg.setAttribute('preserveAspectRatio', 'none');
    svg.setAttribute('role', 'img');
    svg.setAttribute('aria-label', 'Zwrot portfela na tle benchmarku 60% WIG / 40% TBSP');
    if (bench.length > 1) svg.appendChild(makeLine(toPoints(bench, min, max, 460, 140), 'rgba(255,255,255,0.45)', true));
    svg.appendChild(makeLine(toPoints(data.portfolio, min, max, 460, 140), '#84e4ae', false));

    const legend = document.createElement('div');
    legend.className = 'chart-legend';
    legend.innerHTML = '<span><i></i>Portfel</span><span><i class="bench"></i>60% WIG / 40% TBSP</span>';
    container.classList.add('has-data');
    container.replaceChildren(svg, legend);
  }

  function initChart() {
    const container = document.getElementById('perf-chart');
    if (!container) return;
    const msg = document.createElement('p');
    const series = readSeries();
    if (series.status === 'ok') { renderChart(container, series.data); return; }
    msg.className = 'chart-state' + (series.status === 'error' ? ' chart-state--error' : '');
    msg.textContent = series.status === 'error'
      ? 'Błąd odczytu danych wykresu.'
      : 'Brak danych o stopie zwrotu. Wykres pojawi się po podpięciu serii z Excela funduszu.';
    container.replaceChildren(msg);
  }

  /* ---------- Kopiowanie IBAN ---------- */
  function initCopyIban() {
    const button = document.getElementById('copy-iban');
    const status = document.getElementById('copy-status');
    const iban = document.getElementById('iban').textContent.replace(/\s/g, '');
    button.addEventListener('click', async function () {
      try {
        await navigator.clipboard.writeText(iban);
        status.classList.remove('error');
        status.textContent = 'Skopiowano numer rachunku.';
      } catch (err) {
        status.classList.add('error');
        status.textContent = 'Nie udało się skopiować. Zaznacz numer ręcznie.';
      }
      clearTimeout(status._timer);
      status._timer = setTimeout(function () { status.textContent = ''; }, 3000);
    });
  }

  /* ---------- Podmenu Funduszu: podświetlenie bieżącej sekcji ---------- */
  function initFundNav() {
    const nav = document.querySelector('.fx-nav');
    const links = Array.prototype.slice.call(document.querySelectorAll('.fx-nav-links a'));
    if (!nav || !links.length) return;
    const byHash = function (h) { return links.find(function (a) { return a.getAttribute('href') === '#' + h; }); };
    // Kolejność jak na stronie; sekcje bez własnego linku podświetlają najbliższy powiązany.
    const sections = [
      ['pozycje-i-wyceny', 'pozycje-i-wyceny'], ['polityka', 'polityka'], ['nadzor', 'polityka'],
      ['proces', 'proces'], ['bramka', 'proces'], ['organy', 'organy'], ['zespol', 'zespol'],
      ['historia', 'zespol'], ['dokumenty', 'dokumenty'], ['prawne', 'prawne'], ['wspolpraca', 'prawne'], ['wsparcie', 'prawne']
    ].map(function (p) { return { el: document.getElementById(p[0]), link: byHash(p[1]) }; })
      .filter(function (p) { return p.el && p.link; });
    let current = null;

    function update() {
      if (nav.offsetParent === null) return; // zakładka Funduszu niewidoczna
      const line = nav.getBoundingClientRect().bottom + 24;
      let next = null;
      sections.forEach(function (p) { if (p.el.getBoundingClientRect().top <= line) next = p.link; });
      if (next === current) return;
      current = next;
      links.forEach(function (a) { a.classList.toggle('is-current', a === next); });
      const bar = next && next.parentElement;
      if (bar && bar.scrollWidth > bar.clientWidth) bar.scrollTo({ left: next.offsetLeft - 24, behavior: 'smooth' });
    }
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('hashchange', function () { setTimeout(update, 0); });
    window.addEventListener('resize', update);
    update();
  }

  initModes();
  initFilterAndSort();
  initChart();
  initCopyIban();
  initFundNav();
})();
