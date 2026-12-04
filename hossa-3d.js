/* ==========================================================================
   Generator wielowarstwowego obiektu 3D z oficjalnego SVG Hossa ProCapital
   Tworzy fizyczną grubość (ekstruzję w osi Z) + interaktywne przechylenie myszą
   ========================================================================== */
(function () {
  const LOGO_PATHS = [
    {
      transform: 'matrix(1.5979927781 0 0 1.5979927781 254 253.034264224)',
      d: 'M 34.81663 -124.40098 L -86.45476 -124.40098 L -86.45476 124.40098 L 86.45478 124.40098 L 86.45478 -124.40098 z',
      sw: 9.5
    },
    {
      transform: 'matrix(1.5979927781 0 0 1.5979927781 230.5225545821 254)',
      d: 'M -17.58543 -124.25568 L -67.98831 -73.68385 C -68.45322 -73.21738 -68.68135 -72.56516 -68.60854 -71.91062 C -68.53573 -71.25608 -68.16985 -70.66993 -67.6138 -70.31703 L -20.64484 -40.50789 C -20.12466 -40.17776 -19.53783 -39.96691 -18.92649 -39.89049 L -16.45662 -39.58176 L 23.06165 -34.23056 L 21.44833 -21.72432 L 19.42271 -6.02196 C 19.31965 -5.22304 19.44637 -4.41128 19.78803 -3.68179 L 47.70476 55.9242 C 48.03986 56.63969 48.21356 57.4201 48.21356 58.21018 L 48.21356 88.64667 C 48.21356 89.44821 48.42946 90.23495 48.83856 90.92423 L 68.62186 124.25568',
      sw: 9.5
    },
    {
      transform: 'matrix(1.5979927781 0 0 1.5979927781 183.2874811733 122.2798055411)',
      d: 'M 12.56792 -42.40901 L -12.26235 12.17636 C -12.80148 13.36154 -12.61736 14.75043 -11.78805 15.75421 L 10.2339 42.40902',
      sw: 9.5
    },
    {
      transform: 'matrix(1.5979927781 0 0 1.5979927781 297.3980222397 91.3843497343)',
      d: 'M -59.01503 -23.5751 L -54.78677 14.97347 C -54.62349 16.46209 -53.45065 17.63895 -51.9626 17.80732 L -1.27152 23.54301 C -0.38403 23.64343 0.51424 23.50718 1.33203 23.14809 L 59.01502 -2.18013',
      sw: 9.5
    },
    {
      transform: 'matrix(1.6129388013 0 0 1.5782357846 301.9648819194 178.3844240315)',
      d: 'M -55.53473 -37.50282 L 6.14577 -3.85923 C 6.33654 -3.75518 6.51679 -3.63213 6.68391 -3.49189 L 55.53474 37.50282',
      sw: 9.5
    },
    {
      transform: 'matrix(1.5580181668 0 0 1.5863669305 325.3843555242 252.2462549762)',
      d: 'M 40.7468 -9.47633 L 40.08349 -9.47449 C 40.06664 -9.47444 40.04993 -9.47141 40.03417 -9.46553 L -9.91875 9.1753 C -11.10951 9.61966 -12.43292 9.57035 -13.58599 9.03868 L -40.7468 -3.48504',
      sw: 9.5
    },
    {
      transform: 'matrix(1.5979927781 0 0 1.5979927781 349.6802675768 317.183457184)',
      d: 'M 26.12312 -50.33055 L -3.32941 31.25703 C -3.49702 31.72134 -3.78772 32.13133 -4.1704 32.44315 L -26.12312 50.33056',
      sw: 9.5
    },
    {
      transform: 'matrix(1.5979927781 0 0 1.5979927781 367.4317454603 409.3952626461)',
      d: 'M -14.52723 -26.076 L 14.52722 26.07599',
      sw: 9.5
    },
    {
      transform: 'matrix(3.7964497466 0 0 3.7964497466 289.5176624262 186.0088220634)',
      d: 'M -5.86002 3.50891 L 5.86001 -3.50892',
      sw: 4.2
    }
  ];

  function buildSVG(strokeColor, extraStroke) {
    const paths = LOGO_PATHS.map(p =>
      `<g transform="${p.transform}"><path d="${p.d}" fill="none" stroke="${strokeColor}" stroke-width="${p.sw + extraStroke}" stroke-linecap="round" stroke-linejoin="round"/></g>`
    ).join('');
    return `<svg viewBox="0 0 500 500" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">${paths}</svg>`;
  }

  document.querySelectorAll('[data-hossa-3d]').forEach(el => {
    const theme = el.dataset.theme || 'light'; // 'light' | 'dark'
    const size = el.dataset.size || 'hero';     // 'hero' | 'md' | 'nav'
    const layersCount = size === 'nav' ? 7 : 15;
    const depth = size === 'nav' ? 6 : 18;

    el.classList.add('hossa-3d-stage', `hossa-3d-stage--${size}`);
    if (theme === 'dark') el.classList.add('hossa-3d-stage--dark');

    const tilt = document.createElement('div');
    tilt.className = 'hossa-3d-tilt';

    const spinner = document.createElement('div');
    spinner.className = 'hossa-3d-spinner';

    for (let i = 0; i < layersCount; i++) {
      const t = i / (layersCount - 1); // 0 (tył) -> 1 (przód)
      const z = ((t - 0.5) * depth).toFixed(2);
      const isFront = i === layersCount - 1;
      const isBack = i === 0;

      let color;
      if (theme === 'dark') {
        color = isFront ? '#FFFFFF' : isBack ? '#82B996' : '#3E5E49';
      } else {
        color = isFront ? '#304536' : isBack ? '#16231A' : '#4E6B57';
      }

      const layer = document.createElement('div');
      layer.className = 'hossa-3d-layer';
      layer.style.transform = `translateZ(${z}px)`;
      layer.innerHTML = buildSVG(color, (isFront || isBack) ? 0 : 0.6);
      spinner.appendChild(layer);
    }

    tilt.appendChild(spinner);
    el.appendChild(tilt);

    if (size !== 'nav') {
      const orbit = document.createElement('div');
      orbit.className = 'hossa-3d-orbit';
      el.appendChild(orbit);

      const shadow = document.createElement('div');
      shadow.className = 'hossa-3d-shadow';
      el.appendChild(shadow);

      // Interaktywne przechylenie względem kursora (bez kiczowatego skakania)
      el.addEventListener('mousemove', e => {
        const rect = el.getBoundingClientRect();
        const x = (e.clientX - rect.left) / rect.width - 0.5;
        const y = (e.clientY - rect.top) / rect.height - 0.5;
        tilt.style.transform = `rotateX(${(-y * 18).toFixed(2)}deg) rotateY(${(x * 18).toFixed(2)}deg)`;
      });
      el.addEventListener('mouseleave', () => {
        tilt.style.transform = 'rotateX(0deg) rotateY(0deg)';
      });
    }
  });
})();
