// Común a todas las opciones: lo que usan las demostraciones, las descargas de este sistema y el botón de copiar.
const dmg = {
  quieto: matchMedia('(prefers-reduced-motion: reduce)'),
  acciones: new Map(),
  sinMovimiento: () => dmg.quieto.matches,
  /** Lo que hace una demostración al abrir su cajón (opción 1) o al entrar en su tienda (opción 3). */
  alAbrir: (id, accion) => dmg.acciones.set(id, accion),
};

{
  const raiz = document.documentElement;
  const ponerMovimiento = () => raiz.classList.toggle('con-movimiento', !dmg.sinMovimiento());
  ponerMovimiento();
  dmg.quieto.addEventListener('change', ponerMovimiento);

  // ----- Buscar sin acentos, sin palabras vacías y sin distinguir plurales
  const limpio = (t) => t.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  const VACIAS = new Set(['a', 'al', 'con', 'de', 'del', 'el', 'en', 'la', 'las', 'lo', 'los', 'mi', 'mis', 'para', 'por', 'que', 'quiero', 'necesito', 'un', 'una', 'unos', 'unas', 'y', 'o', 'se', 'como', 'hacer']);
  // «fotos» también encuentra «foto»
  const coincide = (palabras, p) => palabras.some((x) => x.startsWith(p) || (p.length > 4 && x.length > 3 && p.replace(/(es|s)$/, '') === x.replace(/(es|s)$/, '')));
  dmg.palabrasDe = (t) => limpio(t).split(/[^a-z0-9ñ]+/).filter((p) => p && !VACIAS.has(p));
  dmg.encaja = (pedidas, palabras) => pedidas.every((p) => coincide(palabras, p));

  // ----- Las descargas de este sistema, destacadas
  const agente = navigator.userAgent;
  const sistema = /Android/.test(agente) ? 'Android' : /Windows/.test(agente) ? 'Windows' : /Mac OS X/.test(agente) && !/iPhone|iPad/.test(agente) ? 'macOS' : /Linux|X11/.test(agente) ? 'Linux' : '';
  dmg.sistema = sistema;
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
