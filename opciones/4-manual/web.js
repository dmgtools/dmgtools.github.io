
// Opción 4: filtrar el índice, cambiar de ficha y montar o desmontar el robot.
{
  document.documentElement.classList.add('con-js');
  const enlaces = [...document.querySelectorAll('.indice a')];
  const fichas = [...document.querySelectorAll('.ficha')];
  const piezas = [...document.querySelectorAll('.pieza')];
  const buscar = document.getElementById('buscar');
  const cuantos = document.getElementById('cuantos');
  const filtros = [...document.querySelectorAll('[data-filtro]')];
  let actual = '';

  // ----- Una ficha a la vista
  const ver = (id, { enfocar = false, apuntar = true } = {}) => {
    const f = fichas.find((x) => x.id === id);
    if (!f) return false;
    actual = id;
    for (const x of fichas) x.classList.toggle('vista', x === f);
    for (const a of enlaces) a.dataset.id === id ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current');
    for (const p of piezas) p.classList.toggle('actual', p.dataset.id === id);
    if (apuntar) history.replaceState(null, '', `#${id}`);
    if (enfocar) {
      f.querySelector('h3').focus({ preventScroll: true });
      const arriba = f.getBoundingClientRect().top;
      if (arriba < 0 || arriba > innerHeight * 0.45) (innerWidth > 900 ? document.querySelector('.programas') : f).scrollIntoView({ behavior: dmg.sinMovimiento() ? 'instant' : 'smooth' });
    }
    return true;
  };
  document.addEventListener('click', (ev) => {
    const a = ev.target.closest('a[href^="#"]');
    const id = a?.getAttribute('href').slice(1);
    if (!fichas.some((f) => f.id === id)) return;
    ev.preventDefault();
    if (!enlaces.some((x) => x.dataset.id === id && !x.parentElement.hidden)) limpiar();
    ver(id, { enfocar: true });
  });
  addEventListener('hashchange', () => ver(decodeURIComponent(location.hash.slice(1)), { enfocar: true }));

  // ----- Buscar y filtrar: se cumplen todas las condiciones marcadas
  const palabras = new Map(enlaces.map((a) => [a, dmg.palabrasDe(a.dataset.busca)]));
  const visibles = () => enlaces.filter((a) => !a.parentElement.hidden);
  const filtrar = () => {
    const pedidas = dmg.palabrasDe(buscar.value);
    const marcados = filtros.filter((f) => f.getAttribute('aria-pressed') === 'true').map((f) => f.dataset.filtro);
    for (const a of enlaces) {
      const cumple = a.dataset.cumple.split('|');
      a.parentElement.hidden = !(marcados.every((m) => cumple.includes(m)) && (!pedidas.length || dmg.encaja(pedidas, palabras.get(a))));
    }
    const hay = visibles();
    cuantos.textContent = !hay.length ? cuantos.dataset.nada : hay.length === 1 ? '1 programa' : `${hay.length} programas`;
    if (hay.length && !hay.some((a) => a.dataset.id === actual)) ver(hay[0].dataset.id, { apuntar: false });
  };
  function limpiar() {
    buscar.value = '';
    for (const f of filtros) f.setAttribute('aria-pressed', 'false');
    filtrar();
  }
  buscar.addEventListener('input', filtrar);
  for (const f of filtros)
    f.addEventListener('click', () => {
      f.setAttribute('aria-pressed', String(f.getAttribute('aria-pressed') !== 'true'));
      filtrar();
    });

  // ----- Teclado
  addEventListener('keydown', (ev) => {
    if (ev.key === '/' && !ev.ctrlKey && !ev.metaKey && !/^(INPUT|TEXTAREA)$/.test(ev.target.tagName)) {
      ev.preventDefault();
      buscar.focus();
      return;
    }
    const enIndice = ev.target.closest?.('.indice');
    if ((ev.key === 'ArrowDown' || ev.key === 'ArrowUp') && (enIndice || ev.target === buscar)) {
      const hay = visibles();
      if (!hay.length) return;
      ev.preventDefault();
      const i = hay.findIndex((a) => a.dataset.id === actual) + (ev.key === 'ArrowDown' ? 1 : -1);
      const a = hay[Math.max(0, Math.min(hay.length - 1, i))];
      ver(a.dataset.id);
      if (enIndice) a.focus();
    }
  });

  // ----- El robot se desmonta al llegar y se puede volver a montar
  const robot = document.querySelector('.robot');
  const boton = document.querySelector('.montar');
  const montar = (junto) => {
    robot.classList.toggle('montado', junto);
    const partes = [...robot.querySelectorAll('.movil')];
    const medio = (partes.length - 1) / 2;
    partes.forEach((g, i) => { g.style.translate = junto ? `0 ${(medio - i) * 26 + (i === 0 ? 10 : 0)}px` : '0 0'; });
    boton.textContent = junto ? 'Desmontar el robot' : 'Montar el robot';
  };
  boton.hidden = false;
  boton.addEventListener('click', () => montar(!robot.classList.contains('montado')));
  if (!dmg.sinMovimiento()) {
    montar(true);
    setTimeout(() => montar(false), 700);
  }

  document.querySelectorAll(`table [data-sistema="${dmg.sistema}"]`).forEach((c) => c.classList.add('tuyo'));
  if (!ver(decodeURIComponent(location.hash.slice(1)), { apuntar: false })) ver(fichas[0]?.id, { apuntar: false });
}
