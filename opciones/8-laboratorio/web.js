
// Opción 8: el selector cambia el proyecto que está en el banco. La dirección recuerda cuál es.
{
  const aparato = document.querySelector('.aparato');
  const proyectos = [...document.querySelectorAll('.proyecto')];
  const teclas = [...document.querySelectorAll('.selector a')];
  const idDe = (a) => decodeURIComponent(a.hash.slice(1));
  const pedido = () => proyectos.find((p) => p.id === decodeURIComponent(location.hash.slice(1)));
  const mostrar = (elegido) => {
    for (const p of proyectos) p.hidden = p !== elegido;
    for (const a of teclas) idDe(a) === elegido.id ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current');
  };
  const estrecha = matchMedia('(max-width:820px)');
  if (proyectos.length) {
    aparato.classList.add('con-selector');
    mostrar(pedido() ?? proyectos[0]);
    for (const a of teclas)
      a.addEventListener('click', (ev) => {
        if (ev.ctrlKey || ev.metaKey || ev.shiftKey) return;
        ev.preventDefault();
        const elegido = proyectos.find((p) => p.id === idDe(a));
        mostrar(elegido);
        if (location.hash !== a.hash) history.pushState(null, '', a.hash);
        // En el móvil el banco queda por debajo del selector: se baja hasta él
        if (estrecha.matches) elegido.scrollIntoView();
      });
    // Las flechas pasan de una tecla a otra
    document.querySelector('.selector').addEventListener('keydown', (ev) => {
      const paso = { ArrowRight: 1, ArrowLeft: -1 }[ev.key];
      const i = teclas.indexOf(document.activeElement);
      if (!paso || i < 0) return;
      ev.preventDefault();
      const otra = teclas[(i + paso + teclas.length) % teclas.length];
      otra.focus();
      otra.click();
    });
    const irA = () => {
      const p = pedido();
      if (p) { mostrar(p); aparato.scrollIntoView(); p.querySelector('h2').focus({ preventScroll: true }); }
    };
    document.querySelectorAll('tbody a').forEach((a) => a.addEventListener('click', (ev) => { ev.preventDefault(); if (location.hash !== a.hash) history.pushState(null, '', a.hash); irA(); }));
    addEventListener('popstate', () => mostrar(pedido() ?? proyectos[0]));
  }
}
