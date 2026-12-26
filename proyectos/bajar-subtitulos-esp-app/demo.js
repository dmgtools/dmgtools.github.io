
// Bajar Subtítulos ESP: la misma frase en tres pistas, con las palabras que las distinguen
{
  const demo = document.querySelector('.demo-bajar-subtitulos-esp-app');
  if (demo) {
    const pistas = {
      en: ['en', 'Hey, grab your phone, we’re taking the car.', 'Inglés: solo se guarda si no hay nada en español.'],
      la: ['es-419', 'Oigan, *agarren* su *celular*, nos vamos en el *carro*.', 'Español latino: se guarda si no hay castellano, y te avisa.'],
      es: ['es', 'Eh, *coged* el *móvil*, que nos vamos en *coche*.', 'Castellano de España: esta es la que se queda.'],
    };
    const botones = [...demo.querySelectorAll('[data-p]')];
    for (const b of botones)
      b.addEventListener('click', () => {
        const [idioma, frase, nota] = pistas[b.dataset.p];
        const sub = demo.querySelector('.sub');
        sub.lang = idioma;
        sub.replaceChildren(...frase.split('*').map((trozo, i) => {
          if (i % 2 === 0) return trozo;
          const m = document.createElement('mark');
          m.textContent = trozo;
          return m;
        }));
        demo.querySelector('.archivo').textContent = nota;
        for (const x of botones) x.setAttribute('aria-pressed', x === b);
      });
  }
}
