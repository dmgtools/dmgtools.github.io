// Lo que se dice y se ve de cada proyecto en esta opción: sus frases, y el antes y el después.
// Un proyecto que no esté aquí sale igualmente, con una frase general y su icono.
const filas = (xs, cambiadas = []) => xs.map(([a, b], i) => `<p class="${cambiadas.includes(i) ? 'nuevo' : ''}"><span>${a}</span><span>${b}</span></p>`).join('');
const papel = (contenido) => `<div class="papel">${contenido}</div>`;
const quijote = 'En un lugar de la Mancha, de cuyo nombre no quiero acordarme, no ha mucho tiempo que vivía un hidalgo de los de lanza en astillero, adarga antigua, rocín flaco y galgo corredor.';
const movil = (clase, contenido) => `<div class="movil"><div class="${clase}">${contenido}</div></div>`;
const cine = (frase, idioma) => `<div class="tele"><i class="luna"></i><i class="monte"></i><p lang="${idioma}">${frase}</p></div>`;
const carpeta = (estado) => `<div class="carpeta"><p class="pedido">«Baja los subtítulos de esta carpeta»</p>${['Serie, episodio 1', 'Serie, episodio 2', 'Serie, episodio 3', 'Película'].map((n) => `<p><span>${n}</span><b class="${estado}">${estado === 'si' ? 'En castellano' : 'Sin subtítulos'}</b></p>`).join('')}</div>`;
const carteles = (elegido) => `<div class="carteles${elegido ? ' elegido' : ''}">${'<i></i>'.repeat(21)}${elegido ? '<div class="uno"><b>La llegada</b><span>116 minutos, para pensar</span></div>' : '<p>¿Qué vemos?</p>'}</div>`;

export const escenas = {
  'pdf-editable': {
    frases: [['un PDF', 'cambiarle el texto'], ['un PDF escaneado', 'corregirlo']],
    antes: papel(`<h4>Presupuesto de pintura</h4>${filas([['Salón', '420 €'], ['Pasillo', '180 €'], ['Total', '600 €']])}<p class="pie">Válido hasta el 30 de enero</p>`),
    despues: papel(`<h4>Presupuesto de pintura</h4>${filas([['Salón y cocina', '690 €'], ['Pasillo', '180 €'], ['Total', '870 €']], [0, 2])}<p class="pie nuevo">Válido hasta el 15 de marzo</p>`),
  },
  'pdf-epub': {
    frases: [['un PDF', 'leerlo en el móvil'], ['un PDF escaneado', 'leerlo como un libro']],
    antes: movil('mini', `<h4>Capítulo primero</h4><p>${quijote} ${quijote}</p><p>${quijote}</p>`),
    despues: movil('grande', `<h4>Capítulo primero</h4><p>${quijote}</p>`),
  },
  'zarzaparrilla-ocr': {
    frases: [['una foto con texto', 'copiar lo que pone'], ['un PDF escaneado', 'pasarlo a Word']],
    antes: '<div class="foto"><div><h4>Gazpacho</h4><p>1 kg de tomates maduros</p><p>1 pepino pequeño</p><p>1 pimiento verde</p><p>Medio diente de ajo</p><p>Aceite, vinagre y sal</p></div></div>',
    despues: papel('<h4>Gazpacho</h4><p>1 kg de tomates maduros</p><p>1 pepino pequeño</p><p>1 pimiento verde</p><p>Medio diente de ajo</p><p>Aceite, vinagre y sal</p>'),
  },
  'bajar-subtitulos-esp-app': {
    frases: [['una película en inglés', 'subtítulos en castellano'], ['unos subtítulos en inglés', 'traducirlos']],
    antes: cine('Hey, where did you leave the car keys?', 'en'),
    despues: cine('Oye, ¿dónde has dejado las llaves del coche?', 'es'),
  },
  'bajar-subtitulos-esp': {
    frases: [['una carpeta de series', 'que mi agente los subtitule']],
    antes: carpeta('no'),
    despues: carpeta('si'),
  },
  'recomendador-series': {
    frases: [['una hora libre', 'que alguien elija qué ver']],
    antes: carteles(false),
    despues: carteles(true),
  },
};
export const frasesDe = (p) => escenas[p.id]?.frases ?? [['curiosidad', `ver qué hace ${p.nombre}`]];
