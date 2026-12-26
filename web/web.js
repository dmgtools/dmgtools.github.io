// Web de dmgtools. Sin este archivo la página se lee entera; con él, los cajones se abren y se puede buscar.
const dmg = {
  quieto: matchMedia('(prefers-reduced-motion: reduce)'),
  acciones: new Map(),
  sinMovimiento: () => dmg.quieto.matches,
  /** Lo que hace una demostración la primera vez que se abre su cajón. */
  alAbrir: (id, accion) => dmg.acciones.set(id, accion),
};

{
  const raiz = document.documentElement;
  const ponerMovimiento = () => raiz.classList.toggle('con-movimiento', !dmg.sinMovimiento());
  ponerMovimiento();
  dmg.quieto.addEventListener('change', ponerMovimiento);

  // ----- Los cajones salen al llegar a ellos
  const cajones = [...document.querySelectorAll('.herramienta')];
  const arrancar = (cajon, espera) => setTimeout(() => dmg.acciones.get(cajon.id)?.(), espera);
  const abrir = (cajon) => {
    if (!cajon.classList.contains('cerrado')) return;
    cajon.classList.remove('cerrado');
    vigia.unobserve(cajon);
    arrancar(cajon, dmg.sinMovimiento() ? 0 : 900);
  };
  const vigia = new IntersectionObserver((vistos) => vistos.forEach((v) => v.isIntersecting && abrir(v.target)), { rootMargin: '0px 0px -22% 0px' });
  for (const c of cajones) {
    // Los que ya se están viendo (al recargar a media página) se quedan abiertos
    if (c.getBoundingClientRect().top < innerHeight * 0.78) { arrancar(c, 0); continue; }
    c.classList.add('cerrado');
    vigia.observe(c);
    c.addEventListener('focusin', () => abrir(c));
  }
  const irA = () => {
    const destino = cajones.find((c) => `#${c.id}` === decodeURIComponent(location.hash));
    if (destino) { abrir(destino); destino.focus({ preventScroll: true }); }
  };
  addEventListener('hashchange', irA);
  irA();

  // ----- Buscar por lo que se quiere hacer
  const limpio = (t) => t.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  const VACIAS = new Set(['a', 'al', 'con', 'de', 'del', 'el', 'en', 'la', 'las', 'lo', 'los', 'mi', 'mis', 'para', 'por', 'que', 'quiero', 'necesito', 'un', 'una', 'unos', 'unas', 'y', 'o', 'se', 'como', 'hacer']);
  const buscar = document.getElementById('buscar');
  const tareas = [...document.querySelectorAll('.tareas li')].map((li) => ({ li, palabras: limpio(li.dataset.busca).split(/[^a-z0-9ñ]+/) }));
  const delCarro = [...document.querySelectorAll('.cajon')];
  const carro = document.querySelector('.carro');
  const robot = document.querySelector('.robot');
  const cuantos = document.getElementById('cuantos');
  // «fotos» también encuentra «foto»
  const coincide = (palabras, p) => palabras.some((x) => x.startsWith(p) || (p.length > 4 && x.length > 3 && p.replace(/(es|s)$/, '') === x.replace(/(es|s)$/, '')));
  const filtrar = () => {
    const pedidas = limpio(buscar.value).split(/[^a-z0-9ñ]+/).filter((p) => p && !VACIAS.has(p));
    const hallados = new Set();
    for (const { li, palabras } of tareas) {
      const si = pedidas.length ? pedidas.every((p) => coincide(palabras, p)) : li.dataset.inicio === 'si';
      li.hidden = !si;
      if (si && pedidas.length) hallados.add(li.dataset.id);
    }
    for (const c of delCarro) c.classList.toggle('abierto', hallados.has(c.dataset.id));
    carro.classList.toggle('buscando', pedidas.length > 0);
    robot.classList.toggle('asomado', hallados.size > 0);
    document.querySelector('.nada').hidden = !pedidas.length || hallados.size > 0;
    cuantos.textContent = !pedidas.length ? '' : hallados.size === 1 ? 'Un proyecto encontrado' : `${hallados.size} proyectos encontrados`;
  };
  buscar.addEventListener('input', filtrar);
  if (buscar.value) filtrar();

  // ----- Una vez al entrar, el robot levanta la tapa y los cajones se asoman de arriba abajo
  if (!dmg.sinMovimiento()) {
    setTimeout(() => robot.classList.add('asomado'), 350);
    delCarro.forEach((c, i) => {
      setTimeout(() => c.classList.add('abierto'), 450 + i * 130);
      setTimeout(() => buscar.value || c.classList.remove('abierto'), 950 + i * 130);
    });
    setTimeout(() => buscar.value || robot.classList.remove('asomado'), 1500 + delCarro.length * 130);
  }

  // ----- El robot sigue el puntero con la mirada y el carro gira un poco con él
  const ojos = [...document.querySelectorAll('.ojo')];
  const portada = document.querySelector('.portada');
  let pendiente = false;
  portada.addEventListener('pointermove', (ev) => {
    if (pendiente || dmg.sinMovimiento() || ev.pointerType !== 'mouse') return;
    pendiente = true;
    requestAnimationFrame(() => {
      pendiente = false;
      const r = robot.getBoundingClientRect();
      const x = Math.max(-1, Math.min(1, (ev.clientX - r.left - r.width / 2) / 420));
      const y = Math.max(-1, Math.min(1, (ev.clientY - r.top - r.height / 2) / 320));
      for (const o of ojos) { o.style.setProperty('--mx', `${x * 17}px`); o.style.setProperty('--my', `${y * 14}px`); }
      // Sobre los cajones se queda quieto, para que no se muevan al ir a pulsarlos
      if (!ev.target.closest('.escena')) { carro.style.setProperty('--ry', `${-26 + x * 5}deg`); carro.style.setProperty('--rx', `${-17 - y * 2}deg`); }
    });
  });

  // ----- Las descargas de este sistema, destacadas
  const agente = navigator.userAgent;
  const sistema = /Android/.test(agente) ? 'Android' : /Windows/.test(agente) ? 'Windows' : /Mac OS X/.test(agente) && !/iPhone|iPad/.test(agente) ? 'macOS' : /Linux|X11/.test(agente) ? 'Linux' : '';
  document.querySelectorAll(`.sistema[data-sistema="${sistema}"]`).forEach((s) => s.classList.add('mio'));

  for (const b of document.querySelectorAll('.copiar'))
    b.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(b.dataset.copia);
        b.textContent = 'Copiado';
      } catch {
        // Sin permiso para el portapapeles: se deja la orden seleccionada para copiarla a mano
        getSelection().selectAllChildren(b.previousElementSibling);
        b.textContent = 'Pulsa Ctrl+C';
      }
      setTimeout(() => { b.textContent = 'Copiar'; }, 2500);
    });
}
