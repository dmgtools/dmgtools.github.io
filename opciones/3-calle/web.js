
// Opción 3: pasear por la calle, buscar una tienda y entrar en ella.
{
  document.documentElement.classList.add('con-js');
  const calle = document.querySelector('.calle');
  const lejos = document.querySelector('.lejos');
  const paseante = document.querySelector('.paseante');
  const pasos = [...document.querySelectorAll('[data-paso]')];
  const tiendas = [...document.querySelectorAll('.tienda')];
  const suave = () => (dmg.sinMovimiento() ? 'instant' : 'smooth');

  // ----- Pasear: el robot camina hacia donde va la calle
  let antes = 0, parar, pendiente = false;
  const mirarExtremos = () => {
    pasos[0].disabled = calle.scrollLeft < 8;
    pasos[1].disabled = calle.scrollLeft > calle.scrollWidth - calle.clientWidth - 8;
  };
  calle.addEventListener('scroll', () => {
    if (pendiente) return;
    pendiente = true;
    requestAnimationFrame(() => {
      pendiente = false;
      const x = calle.scrollLeft;
      if (Math.abs(x - antes) > 1) paseante.style.setProperty('--mira', x > antes ? 1 : -1);
      antes = x;
      if (!dmg.sinMovimiento()) lejos.style.transform = `translateX(${-x * 0.12}px)`;
      paseante.classList.add('andando');
      clearTimeout(parar);
      parar = setTimeout(() => paseante.classList.remove('andando'), 160);
      mirarExtremos();
    });
  }, { passive: true });
  for (const b of pasos) b.addEventListener('click', () => calle.scrollBy({ left: b.dataset.paso * Math.max(300, calle.clientWidth * 0.6), behavior: suave() }));
  addEventListener('resize', mirarExtremos);
  mirarExtremos();

  // ----- Buscar: las que no lo tienen bajan la persiana
  const buscar = document.getElementById('buscar');
  const cuantos = document.getElementById('cuantos');
  const alEmpezar = cuantos.textContent;
  const palabras = new Map(tiendas.map((t) => [t, dmg.palabrasDe(t.dataset.busca)]));
  const filtrar = () => {
    const pedidas = dmg.palabrasDe(buscar.value);
    const abiertas = tiendas.filter((t) => !pedidas.length || dmg.encaja(pedidas, palabras.get(t)));
    for (const t of tiendas) {
      t.classList.toggle('cerrada', !abiertas.includes(t));
      t.classList.toggle('encontrada', pedidas.length > 0 && abiertas.includes(t));
    }
    cuantos.textContent = !pedidas.length ? alEmpezar : !abiertas.length ? buscar.dataset.nada : abiertas.length === 1 ? 'Hay una tienda abierta. Entra a probar.' : `Hay ${abiertas.length} tiendas abiertas.`;
    if (pedidas.length && abiertas.length) calle.scrollTo({ left: abiertas[0].parentElement.offsetLeft - Math.max(20, innerWidth / 2 - 640), behavior: suave() });
  };
  buscar.addEventListener('input', filtrar);
  if (buscar.value) filtrar();

  // ----- Entrar y salir
  const dentro = document.querySelector('.dentro');
  const sala = dentro.querySelector('.sala');
  const interiores = document.querySelector('.interiores');
  const articulos = [...interiores.querySelectorAll('.interior')];
  let actual = null;
  const vaciar = () => { if (actual) { const i = articulos.indexOf(actual); interiores.insertBefore(actual, articulos.slice(i + 1).find((a) => a.parentElement === interiores) ?? null); actual = null; } };
  const entrar = (id) => {
    const a = articulos.find((x) => x.id === id);
    if (!a || a === actual) return;
    vaciar();
    actual = a;
    sala.append(a);
    dentro.className = `dentro p${articulos.indexOf(a)}`;
    dentro.setAttribute('aria-label', a.querySelector('h3').textContent.trim());
    if (!dentro.open) dentro.showModal();
    dentro.scrollTop = 0;
    a.querySelector('h3').focus({ preventScroll: true });
    if (location.hash !== `#${id}`) history.replaceState(null, '', `#${id}`);
    setTimeout(() => dmg.acciones.get(id)?.(), dmg.sinMovimiento() ? 0 : 500);
  };
  dentro.addEventListener('close', () => {
    const tienda = tiendas.find((t) => t.dataset.id === actual?.id);
    vaciar();
    history.replaceState(null, '', location.pathname + location.search);
    tienda?.focus({ preventScroll: true });
    tienda?.scrollIntoView({ block: 'nearest', inline: 'nearest', behavior: suave() });
  });
  dentro.querySelector('.salir').addEventListener('click', () => dentro.close());
  dentro.addEventListener('click', (ev) => { if (ev.target === dentro) dentro.close(); });
  for (const b of dentro.querySelectorAll('[data-otra]')) b.addEventListener('click', () => entrar(articulos[(articulos.indexOf(actual) + Number(b.dataset.otra) + articulos.length) % articulos.length].id));
  document.addEventListener('click', (ev) => {
    const a = ev.target.closest('a[href^="#"]');
    const id = a?.getAttribute('href').slice(1);
    if (!articulos.some((x) => x.id === id)) return;
    ev.preventDefault();
    entrar(id);
  });
  const porDireccion = () => entrar(decodeURIComponent(location.hash.slice(1)));
  addEventListener('hashchange', porDireccion);
  porDireccion();
  document.querySelector(`.senales>[data-sistema="${dmg.sistema}"]`)?.classList.add('mia');
}
