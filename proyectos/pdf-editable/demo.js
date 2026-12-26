
// PDF Editable: el recibo que se puede cambiar
{
  const demo = document.querySelector('.demo-pdf-editable');
  if (demo) {
    const campos = [...demo.querySelectorAll('input')];
    const originales = campos.map((c) => c.value);
    const estilos = [...demo.querySelectorAll('[data-estilo]')];
    const deshacer = demo.querySelector('[data-deshacer]');
    const archivo = demo.querySelector('.archivo');
    let elegido = campos[0];
    const pintar = () => {
      for (const b of estilos) b.setAttribute('aria-pressed', elegido.classList.contains(b.dataset.estilo));
      const cambiado = campos.some((c, i) => c.value !== originales[i] || c.classList.contains('negrita') || c.classList.contains('grande') || c.classList.contains('azul'));
      deshacer.hidden = !cambiado;
      const texto = cambiado ? 'recibo-editable.pdf, y el original sin tocar' : 'recibo.pdf';
      if (archivo.textContent !== texto) archivo.textContent = texto;
    };
    for (const c of campos) {
      c.addEventListener('focus', () => { elegido = c; pintar(); });
      c.addEventListener('input', pintar);
    }
    for (const b of estilos) b.addEventListener('click', () => { elegido.classList.toggle(b.dataset.estilo); pintar(); });
    deshacer.addEventListener('click', () => {
      campos.forEach((c, i) => { c.value = originales[i]; c.classList.remove('negrita', 'grande', 'azul'); });
      pintar();
      campos[0].focus();
    });
  }
}
