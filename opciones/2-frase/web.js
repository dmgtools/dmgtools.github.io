
// Opción 2: completar la frase elige el proyecto, y la página toma su color.
{
  const raiz = document.documentElement;
  raiz.classList.add('con-js');
  const resultados = [...document.querySelectorAll('.resultado')];
  const [tengo, quiero] = [document.querySelector('.hueco[data-tengo]'), document.querySelector('.hueco[data-quiero]')];
  const listas = { tengo: document.getElementById('lista-tengo'), quiero: document.getElementById('lista-quiero') };
  const deTengo = [...listas.tengo.querySelectorAll('button')];
  const frases = [...listas.quiero.querySelectorAll('button')].map((b) => ({ boton: b, tengo: b.parentElement.dataset.de, quiero: b.dataset.v, id: b.dataset.id }));

  const deslizar = (comparador, x) => { comparador.style.setProperty('--x', `${x}%`); comparador.querySelector('input').value = x; };
  const elegir = (frase, avisar = true) => {
    tengo.textContent = frase.tengo;
    quiero.textContent = frase.quiero;
    for (const b of deTengo) b.toggleAttribute('aria-current', b.dataset.v === frase.tengo);
    for (const f of frases) {
      f.boton.parentElement.hidden = f.tengo !== frase.tengo;
      f.boton.toggleAttribute('aria-current', f === frase);
    }
    const r = resultados.find((x) => x.id === frase.id);
    for (const x of resultados) x.classList.toggle('elegido', x === r);
    document.body.className = `p${r.dataset.i}`;
    // El después se destapa solo: es la respuesta a lo que se acaba de pedir
    const c = r.querySelector('.comparar');
    if (c) {
      c.classList.remove('suelta');
      deslizar(c, dmg.sinMovimiento() ? 34 : 100);
      requestAnimationFrame(() => requestAnimationFrame(() => { c.classList.add('suelta'); deslizar(c, 34); }));
    }
    if (avisar) {
      document.getElementById('dicho').textContent = `Para eso está ${r.querySelector('h2').textContent.trim()}`;
      history.replaceState(null, '', `#${frase.id}`);
    }
  };

  for (const c of document.querySelectorAll('.comparar')) c.querySelector('input').addEventListener('input', (ev) => { c.classList.remove('suelta'); deslizar(c, ev.target.value); });
  for (const b of deTengo)
    b.addEventListener('click', () => {
      const suyas = frases.filter((f) => f.tengo === b.dataset.v);
      elegir(suyas[0]);
      listas.tengo.hidePopover();
      // Si con eso se pueden hacer varias cosas, se pregunta cuál
      if (suyas.length > 1) listas.quiero.showPopover({ source: quiero });
    });
  for (const f of frases) f.boton.addEventListener('click', () => { elegir(f); listas.quiero.hidePopover(); });
  document.querySelector('.azar').addEventListener('click', () => {
    const otras = frases.filter((f) => f.tengo !== tengo.textContent || f.quiero !== quiero.textContent);
    elegir(otras[Math.floor(Math.random() * otras.length)]);
  });

  // Los enlaces a un proyecto lo eligen y suben hasta él
  document.addEventListener('click', (ev) => {
    const a = ev.target.closest('a[href^="#"]');
    const frase = a && (frases.find((f) => f.tengo === a.dataset.tengo && f.quiero === a.dataset.quiero) ?? frases.find((f) => `#${f.id}` === a.getAttribute('href')));
    if (!frase) return;
    ev.preventDefault();
    elegir(frase);
    scrollTo({ top: 0, behavior: dmg.sinMovimiento() ? 'instant' : 'smooth' });
    tengo.focus({ preventScroll: true });
  });
  const pedida = frases.find((f) => `#${f.id}` === decodeURIComponent(location.hash));
  elegir(pedida ?? frases[0], false);
  if (pedida) scrollTo({ top: 0, behavior: 'instant' });
  addEventListener('hashchange', () => { const f = frases.find((x) => `#${x.id}` === decodeURIComponent(location.hash)); if (f) elegir(f, false); });
  document.querySelector(`.columna[data-sistema="${dmg.sistema}"]`)?.classList.add('mia');
}
