
// Cartelera: títulos del catálogo base de la app, con carteles dibujados aquí
{
  const demo = document.querySelector('.demo-recomendador-series');
  if (demo) {
    const dibujos = {
      aro: '<circle cx="50" cy="52" r="26" fill="none" stroke="#fff" stroke-width="5" opacity=".85"/>',
      mira: '<circle cx="50" cy="50" r="22" fill="none" stroke="#fff" stroke-width="4"/><path d="M50 16V84M16 50H84" stroke="#fff" stroke-width="4"/>',
      sol: '<circle cx="50" cy="48" r="24" fill="#ffd34d"/>',
      bosque: '<path d="M0 110L18 40L34 110L52 22L70 110L84 48L100 110Z" fill="#000" opacity=".35"/>',
      ojos: '<path d="M14 50Q50 14 86 50Q50 86 14 50Z" fill="#fff" opacity=".9"/><circle cx="50" cy="50" r="13" fill="#16181b"/>',
      caida: '<path d="M50 10V74M30 56L50 78L70 56" fill="none" stroke="#fff" stroke-width="6"/>',
      ciudad: '<path d="M0 100V60H18V38H36V70H50V28H66V56H82V44H100V100Z" fill="#ffd34d" opacity=".75"/>',
      ondas: '<path d="M0 40Q25 22 50 40T100 40M0 56Q25 38 50 56T100 56M0 72Q25 54 50 72T100 72" fill="none" stroke="#fff" stroke-width="4" opacity=".8"/>',
    };
    const catalogo = {
      peli: { mucha: [['La llegada', 116, 'aro', '#2b5876'], ['Anatomía de una caída', 151, 'caida', '#8a3b2a'], ['Zodiac', 157, 'mira', '#5a4a1c']], poca: [['Ex Machina', 108, 'ojos', '#1e6a63'], ['Hijos de los hombres', 109, 'bosque', '#3f5b2e'], ['Nightcrawler', 117, 'ciudad', '#3a2463']] },
      serie: { mucha: [['Dark', 53, 'bosque', '#23405f'], ['Mindhunter', 54, 'ojos', '#6b2f2a'], ['Chernobyl', 60, 'ondas', '#4a5a1e']], poca: [['Fleabag', 26, 'sol', '#a3283f'], ['Silicon Valley', 28, 'ciudad', '#1f5fa8'], ['Barry', 32, 'mira', '#7a3b12']] },
    };
    const puestos = ['Elección para hoy', 'Alternativa', 'Comodín'];
    const eleccion = { tipo: 'peli', energia: 'mucha' };
    const nodo = (etiqueta, texto, clase) => Object.assign(document.createElement(etiqueta), { textContent: texto, className: clase ?? '' });
    const pintar = (animar) => {
      demo.querySelector('.posteres').replaceChildren(...catalogo[eleccion.tipo][eleccion.energia].map(([titulo, minutos, dibujo, color], i) => {
        const li = nodo('li', '', animar ? 'nuevo' : '');
        const poster = nodo('div', '', 'poster');
        poster.style.setProperty('--a', color);
        poster.innerHTML = `<svg viewBox="0 0 100 150" aria-hidden="true">${dibujos[dibujo]}</svg>`;
        poster.append(nodo('strong', titulo), nodo('small', eleccion.tipo === 'peli' ? `${minutos} min` : `${minutos} min por episodio`));
        li.append(poster, nodo('p', puestos[i], 'puesto'));
        return li;
      }));
    };
    for (const b of demo.querySelectorAll('[data-g]'))
      b.addEventListener('click', () => {
        eleccion[b.dataset.g] = b.dataset.v;
        for (const x of demo.querySelectorAll(`[data-g=${b.dataset.g}]`)) x.setAttribute('aria-pressed', x === b);
        pintar(true);
      });
    pintar(false);
  }
}
