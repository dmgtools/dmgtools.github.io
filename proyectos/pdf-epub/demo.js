
// Conversor PDF a EPUB: al agrandar la letra, el PDF se sale y el EPUB se recoloca
{
  const demo = document.querySelector('.demo-pdf-epub');
  const mando = demo?.querySelector('input');
  mando?.addEventListener('input', () => {
    const z = mando.value / 100;
    demo.style.setProperty('--z', z);
    const texto = z < 1.2 ? 'Los dos se leen igual de pequeños.' : 'El PDF se sale de la pantalla. El EPUB se recoloca.';
    const estado = demo.querySelector('.archivo');
    if (estado.textContent !== texto) estado.textContent = texto;
  });
  // La página del EPUB se puede desplazar también con el teclado
  demo?.querySelector('.texto').setAttribute('tabindex', '0');
  demo?.querySelector('.texto').setAttribute('role', 'region');
  demo?.querySelector('.texto').setAttribute('aria-label', 'Página del EPUB');
}
