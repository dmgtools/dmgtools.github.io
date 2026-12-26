
// Solo si activa.json fija el modo de entrada: un botón para cambiarlo, que recuerda lo elegido en este navegador.
{
  const raiz = document.documentElement;
  const CLAVE = 'dmgtools-modo';
  const boton = document.createElement('button');
  boton.type = 'button';
  boton.className = 'cambiar-modo';
  const esOscuro = () => getComputedStyle(raiz).colorScheme === 'dark';
  const poner = (modo) => {
    if (['light', 'dark'].includes(modo)) raiz.style.colorScheme = modo;
    boton.textContent = esOscuro() ? 'Modo claro' : 'Modo oscuro';
  };
  let guardado = null;
  try { guardado = localStorage.getItem(CLAVE); } catch { /* sin memoria: el modo de entrada */ }
  poner(guardado);
  boton.addEventListener('click', () => {
    poner(esOscuro() ? 'light' : 'dark');
    try { localStorage.setItem(CLAVE, raiz.style.colorScheme); } catch { /* sin memoria */ }
  });
  document.querySelector('nav[aria-label="Secciones"]').append(boton);
}
