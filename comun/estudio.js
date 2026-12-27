
// Común a los diseños de estudio (5 a 8): la barra que se esconde al bajar, la mirada del robot y el arranque de las demostraciones.
{
  const raiz = document.documentElement;
  const barra = document.querySelector('.barra');

  // ----- Al bajar, la barra se esconde; al subir, vuelve. Con el teclado dentro no se esconde
  const esconder = (si) => raiz.classList.toggle('sin-barra', si);
  let antes = scrollY, recorrido = 0;
  addEventListener('scroll', () => {
    const y = Math.max(0, Math.min(scrollY, raiz.scrollHeight - innerHeight));
    const paso = y - antes;
    antes = y;
    if (y <= barra.offsetHeight) { recorrido = 0; esconder(false); return; }
    recorrido = Math.sign(paso) === Math.sign(recorrido) ? recorrido + paso : paso;
    if (recorrido > 8 && !barra.querySelector(':focus-visible')) esconder(true);
    else if (recorrido < -8) esconder(false);
  }, { passive: true });
  barra.addEventListener('focusin', () => esconder(false));

  // ----- El robot sigue el puntero: los ojos miran hacia él y la cabeza gira un poco a izquierda o derecha
  const robot = barra.querySelector('.robot');
  const ojos = [...robot.querySelectorAll('.ojo')];
  const tope = (n) => Math.max(-1, Math.min(1, n));
  let puntero = null;
  const mirar = () => {
    const r = robot.getBoundingClientRect();
    const dx = puntero.x - r.left - r.width / 2;
    const dy = puntero.y - r.top - r.height / 2;
    puntero = null;
    for (const o of ojos) { o.style.setProperty('--mx', `${tope(dx / 260) * 20}px`); o.style.setProperty('--my', `${tope(dy / 260) * 15}px`); }
    // La cabeza reparte su giro por todo el ancho de la ventana: a la izquierda en un lado y a la derecha en el otro
    robot.style.setProperty('--giro', `${-26 + tope((dx + r.left + r.width / 2) / innerWidth) * 56}deg`);
  };
  const seguir = (ev) => {
    if (dmg.sinMovimiento()) return;
    if (!puntero) requestAnimationFrame(mirar);
    puntero = { x: ev.clientX, y: ev.clientY };
  };
  addEventListener('pointermove', seguir, { passive: true });
  addEventListener('pointerdown', seguir, { passive: true });

  // ----- Cada demostración arranca la primera vez que se ve
  const vigia = new IntersectionObserver((vistos) => {
    for (const v of vistos) if (v.isIntersecting) { vigia.unobserve(v.target); dmg.acciones.get(v.target.dataset.demo)?.(); }
  }, { threshold: 0.4 });
  document.querySelectorAll('[data-demo]').forEach((d) => vigia.observe(d));
}
