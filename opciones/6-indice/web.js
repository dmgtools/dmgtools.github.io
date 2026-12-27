
// Opción 6: al abrir un proyecto se cierra el anterior y el nombre pulsado sube arriba del todo.
{
  const todos = [...document.querySelectorAll('.indice details')];
  const boton = document.querySelector('.todos button');
  const rotular = () => { boton.textContent = todos.every((d) => d.open) ? 'Cerrar todos' : 'Abrir todos'; };
  const abrir = (elegido) => {
    const antes = elegido.getBoundingClientRect().top;
    for (const d of todos) d.open = d === elegido;
    // Los que se cierran por encima no mueven lo que se está mirando; después, se sube con suavidad
    scrollBy({ top: elegido.getBoundingClientRect().top - antes, behavior: 'instant' });
    elegido.parentElement.scrollIntoView();
    rotular();
  };
  for (const d of todos)
    d.firstElementChild.addEventListener('click', (ev) => {
      ev.preventDefault();
      if (d.open) { d.open = false; rotular(); } else abrir(d);
    });
  boton.hidden = false;
  boton.addEventListener('click', () => {
    const si = !todos.every((d) => d.open);
    for (const d of todos) d.open = si;
    rotular();
    if (!si) document.getElementById('proyectos').scrollIntoView();
  });
  const irA = () => {
    const d = document.getElementById(decodeURIComponent(location.hash.slice(1)))?.querySelector('details');
    if (d) { abrir(d); d.firstElementChild.focus({ preventScroll: true }); }
  };
  // También si se pulsa dos veces el mismo enlace de la tabla, que no cambia la dirección
  document.querySelectorAll('tbody a').forEach((a) => a.addEventListener('click', () => { if (a.hash === location.hash) irA(); }));
  addEventListener('hashchange', irA);
  irA();
}
