// Los dibujos a línea del manual. Todo se traza con currentColor; .a es el color de acento y .f, el del papel.
import { e } from '../../comun/html.mjs';

const hoja = (x, y, w = 62, h = 82) => `<path class="f" d="M${x} ${y}h${w - 16}l16 16v${h - 16}h-${w}z"/><path d="M${x + w - 16} ${y}v16h16"/>`;
const renglones = (x, y, w, n, paso = 13) => Array.from({ length: n }, (_, i) => `<path d="M${x} ${y + i * paso}h${i === n - 1 ? w * 0.6 : w}"/>`).join('');
const flecha = (x, y, largo) => `<path class="t" d="M${x} ${y}h${largo}m-11-9l11 9l-11 9"/>`;
const mano = (x, y) => `<path class="a" d="M${x} ${y}l0 32l8-7l6 13l7-3l-6-13h11z"/>`;
const movil = (x, y, dentro) => `<rect class="f" x="${x}" y="${y}" width="62" height="104" rx="9"/><path d="M${x + 24} ${y + 95}h14"/>${dentro}`;
const pantalla = (x, y, w, h, dentro) => `<rect class="f" x="${x}" y="${y}" width="${w}" height="${h}" rx="5"/>${dentro}`;
const foto = (x, y) => `<rect class="f" x="${x}" y="${y}" width="84" height="66"/><circle class="a" cx="${x + 62}" cy="${y + 19}" r="8"/><path d="M${x} ${y + 54}l24-24l18 18l14-12l28 24"/>`;
const paso = (dibujo) => `<svg viewBox="0 0 220 130" aria-hidden="true">${dibujo}</svg>`;

const PASOS = {
  'pdf-editable': [
    ['Elige el PDF, o una carpeta entera.', `${hoja(52, 24)}${hoja(66, 16)}${renglones(76, 46, 42, 4)}${mano(136, 70)}`],
    ['Se crea una copia con un campo en cada línea.', `${hoja(22, 24)}${renglones(32, 54, 42, 4)}${flecha(94, 66, 30)}${hoja(136, 24)}<path d="M143 50h48v11h-48zM143 66h48v11h-48zM143 82h48v11h-48z"/>`],
    ['Pulsa una línea y escribe encima.', `<rect class="f" x="24" y="38" width="172" height="46"/><path d="M38 61h62"/><path class="t" d="M112 46v30"/>${mano(128, 66)}`],
  ],
  'pdf-epub': [
    ['Elige el PDF.', `${hoja(78, 16, 68, 94)}${renglones(88, 44, 48, 5, 12)}<path class="t" d="M88 28h30M102 102h18"/>`],
    ['Se quitan cabeceras, pies y números de página.', `${hoja(20, 24)}<path class="t" d="M28 36h24M42 98h18M24 28l32 16M56 28l-32 16"/>${renglones(30, 56, 42, 3)}${flecha(94, 66, 30)}${renglones(140, 34, 56, 6, 13)}`],
    ['Abre el libro en el lector o en el móvil.', `${movil(26, 12, renglones(36, 32, 42, 5))}<path class="f" d="M110 38q22-12 42 0q20-12 42 0v62q-22-12-42 0q-20-12-42 0z"/><path d="M152 38v62M120 54q12-5 24 0M120 68q12-5 24 0M160 54q12-5 24 0M160 68q12-5 24 0"/>`],
  ],
  'zarzaparrilla-ocr': [
    ['Elige una foto, una captura, un PDF o una carpeta.', `${foto(38, 40)}<g transform="translate(24 -16)">${foto(62, 40)}</g>`],
    ['El texto se reconoce en tu equipo.', `${pantalla(40, 14, 140, 84, '<path class="t" d="M52 56h116"/><path d="M58 34h66M58 45h88M58 70h84M58 82h50"/>')}<path d="M84 116h52M110 98v18"/>`],
    ['Recoge el resultado en cuatro formatos.', `${['.md', '.txt', '.epub', '.docx'].map((t, i) => `${hoja(12 + i * 51, 28, 44, 62)}<text x="${34 + i * 51}" y="110" text-anchor="middle">${t}</text>${renglones(19 + i * 51, 54, 29, 3, 10)}`).join('')}`],
  ],
  'bajar-subtitulos-esp-app': [
    ['Arrastra el vídeo a la ventana.', `${pantalla(76, 14, 124, 98, '<path d="M76 32h124"/><path stroke-dasharray="7 6" d="M92 46h92v52h-92z"/>')}<rect class="f" x="26" y="58" width="74" height="46"/><path class="a" d="M55 70l20 11l-20 11z"/>${mano(92, 84)}`],
    ['Se descartan los latinos y los de otro episodio.', `${[14, 50, 86].map((y, i) => `<rect class="f" x="32" y="${y}" width="118" height="26"/><path d="M42 ${y + 13}h${[70, 92, 60][i]}"/>${i === 1 ? `<path class="t" d="M164 ${y + 13}l9 9l17-20"/>` : `<path d="M166 ${y + 3}l20 20M186 ${y + 3}l-20 20"/>`}`).join('')}`],
    ['El subtítulo queda junto al vídeo, con su mismo nombre.', `<rect class="f" x="24" y="24" width="78" height="56"/><path class="a" d="M54 38l22 14l-22 14z"/>${hoja(128, 16, 56, 72)}${renglones(137, 44, 38, 3)}<text x="63" y="110" text-anchor="middle">serie.mkv</text><text x="156" y="110" text-anchor="middle">serie.srt</text>`],
  ],
  'bajar-subtitulos-esp': [
    ['Instala la skill con la orden de abajo.', `${pantalla(28, 20, 164, 90, '<path d="M28 40h164"/><path class="t" d="M42 56l11 9l-11 9M62 76h22"/><path d="M96 66h70"/>')}`],
    ['Pídele los subtítulos a tu agente.', `<path class="f" d="M24 18h124v44h-96l-16 16v-16h-12z"/><path d="M38 34h92M38 47h60"/><rect class="f" x="132" y="76" width="60" height="42" rx="10"/><circle class="a" cx="150" cy="96" r="6"/><circle class="a" cx="174" cy="96" r="6"/><path d="M152 76v-8h20v8"/>`],
    ['Repítelo cuando añadas vídeos a la carpeta.', `<path class="f" d="M34 34h44l10 12h82v62h-136z"/><path class="a" d="M88 62l26 15l-26 15z"/><path class="t" d="M182 44a34 34 0 0 1 6 54m0-16v16h-16"/>`],
  ],
  'recomendador-series': [
    ['Indica cuánto tiempo y cuánta energía tienes.', `<circle class="f" cx="68" cy="64" r="42"/><path class="t" d="M68 38v26l18 12"/><path d="M130 44h66M130 86h66"/><circle class="a" cx="158" cy="44" r="10"/><circle class="a" cx="182" cy="86" r="10"/>`],
    ['Recibe una lista ordenada.', `${[[24, 34, 1], [84, 14, 0], [144, 40, 2]].map(([x, y, n]) => `<rect class="${n ? 'f' : 'a'}" x="${x}" y="${y}" width="52" height="${112 - y}"/><circle class="f" cx="${x + 26}" cy="${y + 28}" r="12"/>`).join('')}`],
    ['Valora lo que veas: la siguiente lista lo tiene en cuenta.', `${[42, 88, 134].map((x, i) => `<path class="${i < 2 ? 'a' : 'f'}" d="M${x + 18} 40l6 14l15 1l-12 10l4 15l-13-8l-13 8l4-15l-12-10l15-1z"/>`).join('')}`],
  ],
};
const GENERICOS = [
  ['Abre su repositorio en GitHub.', `${pantalla(34, 18, 152, 92, '<path d="M34 38h152"/><path d="M50 56h70M50 72h96M50 88h48"/>')}${mano(142, 72)}`],
  ['Sigue los pasos de su documentación.', `${hoja(80, 14, 68, 98)}<path class="t" d="M92 48l5 5l9-11M92 70l5 5l9-11"/><path d="M114 50h24M114 72h24M92 94h46"/>`],
];
export const pasos = (p) => (PASOS[p.id] ?? GENERICOS).map(([texto, dibujo]) => `<li>${paso(dibujo)}<p>${e(texto)}</p></li>`).join('');

// ----- El robot despiezado: una pieza por proyecto, así que crece con ellos
const FRENTES = {
  'pdf-editable': '<path d="M14 12h70M14 24h96"/><path class="t" d="M126 8v20"/>',
  'pdf-epub': '<path d="M18 8q30-6 46 2q16-8 46-2v20q-30-6-46 2q-16-8-46-2zM64 10v20"/>',
  'zarzaparrilla-ocr': '<path d="M14 6h40v24h-40zM14 26l14-11l10 8l6-5l10 8M72 10h50M72 19h50M72 28h30"/>',
  'bajar-subtitulos-esp-app': '<path d="M14 5h60v26h-60z"/><path class="a" d="M38 11l12 7l-12 7z"/><path d="M90 13h34M90 24h22"/>',
  'bajar-subtitulos-esp': '<path class="t" d="M16 9l12 9l-12 9"/><path d="M38 28h26M78 12h46M78 22h30"/>',
  'recomendador-series': '<path d="M14 5h22v26h-22zM74 5h22v26h-22z"/><path class="a" d="M44 5h22v26h-22z"/><path d="M106 18h18"/>',
};
const [X, W, F, ALTO, HUECO] = [290, 250, 44, 40, 26];
const caja = (y, h, dentro = '') => `<path class="f techo" d="M${X} ${y}l${F} -${F * 0.5}h${W}l-${F} ${F * 0.5}z"/><path class="f s" d="M${X + W} ${y}l${F} -${F * 0.5}v${h}l-${F} ${F * 0.5}z"/><rect class="f" x="${X}" y="${y}" width="${W}" height="${h}"/>${dentro}`;

export function robot(proyectos) {
  const y0 = 188;
  const base = y0 + proyectos.length * (ALTO + HUECO);
  const alto = base + 92;
  const piezas = proyectos.map((p, i) => {
    const y = y0 + i * (ALTO + HUECO);
    const derecha = i % 2 === 0;
    const [bx, borde] = derecha ? [656, X + W + F] : [226, X];
    const cy = y + ALTO / 2 - (derecha ? F * 0.25 : 0);
    return `<a class="pieza" href="#${e(p.id)}" data-id="${e(p.id)}" aria-label="${i + 1}, ${e(p.nombre)}"><g class="movil">${caja(y, ALTO, `<g transform="translate(${X + 8} ${y + 2})">${FRENTES[p.id] ?? '<circle cx="28" cy="18" r="10"/><path class="t" d="M50 18h28M64 4v28"/><path d="M92 18h32"/>'}</g><circle cx="${X + W - 24}" cy="${y + ALTO / 2}" r="6"/>`)}</g>
    <path class="guia" d="M${borde} ${cy}H${derecha ? bx - 19 : bx + 19}"/><circle class="globo" cx="${bx}" cy="${cy}" r="19"/><text class="n" x="${bx}" y="${cy + 7}" text-anchor="middle">${i + 1}</text><text class="nombre" x="${derecha ? bx + 30 : bx - 30}" y="${cy + 7}" text-anchor="${derecha ? 'start' : 'end'}">${e(p.corto)}</text></a>`;
  });
  const cx = X + W / 2;
  return `<svg class="robot" viewBox="0 0 880 ${alto}" role="group" aria-label="Robot desmontado: cada pieza lleva a un programa">
  <path class="eje" d="M${X} 150V${base}M${X + W} 150V${base}M${X + W + F} 128V${base - 22}"/>
  <g class="tapa movil"><path d="M${cx - 34} 58v-30a14 14 0 0 1 14-14h84a14 14 0 0 1 14 14v18" class="grueso"/>${caja(66, 86, `<rect class="v" x="${X + 26}" y="${86}" width="${W - 52}" height="46" rx="23"/><circle class="a" cx="${cx - 46}" cy="109" r="13"/><circle class="a" cx="${cx + 46}" cy="109" r="13"/>`)}</g>
  ${piezas.join('')}
  <g class="base movil">${caja(base, 34, `<path d="M${cx - 34} ${base + 17}h68" class="grueso"/>`)}<path class="grueso" d="M${X + 58} ${base + 34}v26h-22M${X + W - 58} ${base + 34}v26h22"/></g>
</svg>`;
}
