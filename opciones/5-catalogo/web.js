
// Opción 5: el índice señala el proyecto que se está viendo.
{
  const enlaces = new Map([...document.querySelectorAll('.panel a')].map((a) => [decodeURIComponent(a.hash.slice(1)), a]));
  const proyectos = [...document.querySelectorAll('.proyecto')];
  let actual = null, pendiente = false;
  const senalar = () => {
    pendiente = false;
    const linea = innerHeight * 0.4;
    const id = [...proyectos].reverse().find((p) => p.getBoundingClientRect().top <= linea)?.id ?? proyectos[0]?.id;
    // Al pasar del último, en la tabla, ya no hay ninguno
    const visto = proyectos.at(-1)?.getBoundingClientRect().bottom < linea ? null : id;
    if (visto === actual) return;
    enlaces.get(actual)?.removeAttribute('aria-current');
    enlaces.get(visto)?.setAttribute('aria-current', 'true');
    actual = visto;
  };
  addEventListener('scroll', () => { if (!pendiente) { pendiente = true; requestAnimationFrame(senalar); } }, { passive: true });
  addEventListener('resize', senalar);
  senalar();
}
