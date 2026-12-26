
// Opción 1: los cajones se abren al llegar a ellos, y el buscador saca los del carro.
{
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
  const buscar = document.getElementById('buscar');
  const tareas = [...document.querySelectorAll('.tareas li')].map((li) => ({ li, palabras: dmg.palabrasDe(li.dataset.busca) }));
  const delCarro = [...document.querySelectorAll('.cajon')];
  const carro = document.querySelector('.carro');
  const robot = document.querySelector('.robot');
  const cuantos = document.getElementById('cuantos');
  const filtrar = () => {
    const pedidas = dmg.palabrasDe(buscar.value);
    const hallados = new Set();
    for (const { li, palabras } of tareas) {
      const si = pedidas.length ? dmg.encaja(pedidas, palabras) : li.dataset.inicio === 'si';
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
}
