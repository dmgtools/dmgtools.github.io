// Opción 7: lo que hace cada proyecto, dibujado en blanco sobre su tono. Clases: a = blanco, b y v = blanco más suave, t = tono de la lámina.
// Un proyecto sin dibujo lleva su icono.
import { icono } from '../../comun/html.mjs';

const linea = (x, y, ancho, clase = 't2', alto = 8) => `<rect class="${clase}" x="${x}" y="${y}" width="${ancho}" height="${alto}"/>`;
const lineas = (x, y, anchos, paso, clase, alto) => anchos.map((a, i) => linea(x, y + i * paso, a, clase, alto)).join('');

const DIBUJOS = {
  // Una hoja con una línea convertida en campo, y el cursor dentro
  'pdf-editable': `<path class="a" d="M150 20H318L366 68V260H150Z"/><path class="t2" d="M318 20L366 68H318Z"/>${lineas(176, 56, [96, 118], 24)}${lineas(176, 176, [164, 140, 164, 90], 24)}
    <rect class="t" x="112" y="110" width="288" height="46"/><rect class="borde" x="112" y="110" width="288" height="46"/>${linea(130, 128, 150, 'a', 10)}<path class="trazo" d="M294 118V148M287 118H301M287 148H301"/>`,
  // La página rígida del PDF y, delante, el libro con la letra grande
  'pdf-epub': `<rect class="v" x="96" y="26" width="168" height="240"/>${lineas(116, 50, [128, 120, 128, 112, 128, 124, 128, 96, 128, 120, 128, 110], 17, 'b', 5)}
    <rect class="a" x="216" y="56" width="176" height="230" rx="14"/><rect class="t" x="230" y="72" width="148" height="200"/>${linea(246, 92, 74, 'a', 14)}${lineas(246, 126, [116, 104, 116, 84, 116], 26, 'b', 11)}`,
  // La foto torcida que pasa por la línea de lectura y sale como texto
  'zarzaparrilla-ocr': `<rect class="v" x="60" y="44" width="172" height="216"/><g transform="rotate(-9 146 160)"><rect class="b" x="88" y="74" width="122" height="190"/>${lineas(102, 94, [62, 92, 80, 92, 70, 92, 84], 22, 't', 7)}</g>
    <rect class="a" x="230" y="20" width="5" height="240"/>${linea(260, 74, 92, 'a', 13)}${lineas(260, 106, [136, 118, 136, 104, 136, 124], 23, 'a', 8)}`,
  // Una pantalla con la palabra que delata de dónde es el subtítulo
  'bajar-subtitulos-esp-app': `<rect class="v" x="60" y="34" width="340" height="230"/><circle class="b" cx="318" cy="92" r="28"/><path class="b" d="M60 190L132 112L188 164L254 96L400 214V264H60Z"/>
    <rect class="t" x="92" y="192" width="276" height="44"/>${linea(110, 210, 56, 'a', 10)}<rect class="a" x="178" y="200" width="92" height="28"/>${linea(190, 210, 68, 't', 9)}${linea(282, 210, 68, 'a', 10)}`,
  // La orden que se le da al agente y su respuesta
  'bajar-subtitulos-esp': `<rect class="v" x="60" y="34" width="340" height="230"/><path class="trazo gordo" d="M88 66L108 84L88 102"/>${linea(126, 79, 190, 'a', 11)}<rect class="b" x="326" y="70" width="14" height="28"/>
    ${[0, 1, 2, 3].map((i) => `<path class="trazo" d="M90 ${146 + i * 28}l6 6 11 -13"/>${linea(126, 143 + i * 28, [150, 196, 172, 188][i], 'b', 9)}`).join('')}`,
  // Tres carteles, y el del centro elegido
  'recomendador-series': `<rect class="v" x="82" y="84" width="104" height="180"/><rect class="b" x="296" y="84" width="104" height="180"/><path class="b" d="M82 200L118 150L146 186L186 130V264H82Z"/><circle class="v" cx="348" cy="142" r="26"/>
    <rect class="a" x="176" y="34" width="130" height="230"/><path class="t" d="M222 100L268 130L222 160Z"/>${lineas(196, 200, [90, 62], 22)}`,
};

export const dibujo = (p) =>
  DIBUJOS[p.id] ? `<svg class="dibujo" viewBox="60 0 340 260" preserveAspectRatio="xMaxYMax meet" aria-hidden="true">${DIBUJOS[p.id]}</svg>` : icono(p, 120, 'dibujo');
