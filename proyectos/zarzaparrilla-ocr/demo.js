
// Zarzaparrilla OCR: la foto se lee línea a línea y el mosaico se va pintando
{
  const demo = document.querySelector('.demo-zarzaparrilla-ocr');
  if (demo) {
    const lineas = ['Gazpacho', '1 kg de tomates maduros', '1 pepino pequeño', '1 pimiento verde', 'Medio diente de ajo', 'Aceite, vinagre y sal', 'Triturar, colar y enfriar', 'dos horas en la nevera.'];
    const resultado = demo.querySelector('.resultado');
    const mosaico = demo.querySelector('.mosaico');
    const estado = demo.querySelector('.archivo');
    const pestanas = [...demo.querySelectorAll('.pestanas button')];
    let formato = 'md', leidas = lineas.length, reloj;
    mosaico.append(...lineas.map(() => document.createElement('i')));
    const pintar = () => {
      resultado.dataset.f = formato;
      resultado.replaceChildren();
      lineas.slice(0, leidas).forEach((linea, i) => {
        if (i === 0 && (formato === 'epub' || formato === 'docx')) {
          const titulo = document.createElement('strong');
          titulo.textContent = linea;
          resultado.append(titulo);
        } else resultado.append((i === 0 && formato === 'md' ? '# ' : '') + linea + '\n' + (i === 0 && formato === 'md' ? '\n' : ''));
      });
      [...mosaico.children].forEach((c, i) => c.classList.toggle('ya', i < leidas));
    };
    for (const b of pestanas)
      b.addEventListener('click', () => {
        formato = b.dataset.f;
        for (const x of pestanas) x.setAttribute('aria-pressed', x === b);
        pintar();
      });
    const leer = () => {
      clearInterval(reloj);
      if (dmg.sinMovimiento()) { leidas = lineas.length; pintar(); return; }
      leidas = 0;
      estado.textContent = 'Leyendo gazpacho.jpg…';
      demo.classList.remove('leyendo');
      void demo.offsetWidth;
      demo.classList.add('leyendo');
      pintar();
      reloj = setInterval(() => {
        leidas += 1;
        pintar();
        if (leidas < lineas.length) return;
        clearInterval(reloj);
        demo.classList.remove('leyendo');
        estado.textContent = 'gazpacho.jpg leído: 8 líneas';
      }, 235);
    };
    demo.querySelector('.leer').addEventListener('click', leer);
    dmg.alAbrir('zarzaparrilla-ocr', leer);
    pintar();
  }
}
