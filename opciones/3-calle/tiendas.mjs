// Las fachadas de la calle, dibujadas en SVG. Un proyecto que no esté aquí abre una tienda nueva con su inicial.
import { e } from '../../comun/html.mjs';

const TINTA = '#22304a';
const libro = (x, y, w, h, c) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="2" fill="${c}"/><path d="M${x + 3} ${y + 9}h${w - 6}" stroke="#fff" stroke-width="2.500" opacity=".7"/>`;
const hoja = (x, y, giro, extra = '') => `<g transform="translate(${x} ${y}) rotate(${giro})"><rect width="44" height="58" rx="2" fill="#fff"/><path d="M8 13h28M8 22h28M8 31h28M8 40h18" stroke="#8ea0bb" stroke-width="3"/>${extra}</g>`;
const cartel = (x, y, c, dibujo) => `<g transform="translate(${x} ${y})"><rect width="38" height="54" rx="2" fill="${c}"/>${dibujo}</g>`;

// Lo que hay en cada escaparate, en un hueco de 190 × 124
const ESCAPARATES = {
  papeleria: `${hoja(14, 34, -7)}${hoja(66, 26, 4, '<path d="M8 31h28" stroke="#e2574c" stroke-width="4"/>')}<g transform="translate(150 16) rotate(20)"><path d="M0 0h16v66l-8 16l-8-16z" fill="#f4b63f"/><path d="M0 0h16v-10a8 8 0 0 0-16 0z" fill="#e2574c"/><path d="M0 66h16l-8 16z" fill="#f6dfb8"/><path d="M5 76h6l-3 6z" fill="${TINTA}"/></g><rect x="10" y="106" width="118" height="12" fill="#e8c98c"/><path d="M20 106v6M32 106v6M44 106v6M56 106v6M68 106v6M80 106v6M92 106v6M104 106v6M116 106v6" stroke="${TINTA}" stroke-width="2"/>`,
  libreria: `<path d="M0 60h190M0 121h190" stroke="#8a5a36" stroke-width="6"/>${[[10, 14, 16, 43, '#d9573f'], [28, 20, 14, 37, '#2f7d78'], [44, 10, 18, 47, '#f0b13c'], [64, 22, 13, 35, '#3f64a8'], [79, 16, 17, 41, '#a84a78'], [126, 18, 15, 39, '#2f7d78'], [143, 12, 18, 45, '#d9573f'], [163, 24, 14, 33, '#f0b13c'], [12, 82, 15, 36, '#3f64a8'], [29, 76, 18, 42, '#a84a78'], [49, 84, 14, 34, '#f0b13c']].map((l) => libro(...l)).join('')}<path d="M78 112q26-16 46-2q20-14 46 2v-32q-26-14-46 0q-20-14-46 0z" fill="#fff" stroke="${TINTA}" stroke-width="3"/><path d="M124 80v30M88 88q14-5 26 0M88 97q14-5 26 0M134 88q14-5 26 0M134 97q14-5 26 0" fill="none" stroke="#8ea0bb" stroke-width="3"/>`,
  fotos: `<path d="M0 12q95 26 190 0" fill="none" stroke="${TINTA}" stroke-width="2"/>${[[18, 16, '#c98a4b'], [62, 22, '#4f9d76'], [106, 22, '#3f74b5'], [150, 16, '#d9573f']].map(([x, y, c]) => `<rect x="${x}" y="${y}" width="28" height="34" fill="#fff"/><rect x="${x + 4}" y="${y + 4}" width="20" height="20" fill="${c}"/>`).join('')}<rect x="46" y="72" width="98" height="46" rx="8" fill="${TINTA}"/><rect x="60" y="62" width="30" height="14" rx="3" fill="${TINTA}"/><circle cx="96" cy="96" r="19" fill="#dfe8ef"/><circle cx="96" cy="96" r="13" fill="#3f74b5"/><circle cx="91" cy="91" r="4" fill="#fff"/><circle cx="131" cy="82" r="4" fill="#f4b63f"/>`,
  cine: `<rect x="12" y="10" width="166" height="104" rx="4" fill="#0e1430"/><path d="M12 84l36-34l26 24l34-40l40 44l30-22v54a4 4 0 0 1-4 4h-158a4 4 0 0 1-4-4z" fill="#34478a"/><circle cx="146" cy="34" r="12" fill="#ffe3a0"/><path d="M42 98h106" stroke="#fff" stroke-width="6" stroke-linecap="round"/><path d="M62 98h30" stroke="#ffd34d" stroke-width="6" stroke-linecap="round"/>`,
  recados: `<g transform="translate(8 24)"><rect x="4" y="16" width="78" height="66" rx="16" fill="#c3ccd8" stroke="${TINTA}" stroke-width="4"/><rect x="14" y="30" width="58" height="26" rx="13" fill="${TINTA}"/><circle cx="31" cy="43" r="7" fill="#ffc53a"/><circle cx="55" cy="43" r="7" fill="#ffc53a"/><path d="M30 16v-8h26v8" fill="none" stroke="#d9374a" stroke-width="7"/><path d="M32 69h22" stroke="${TINTA}" stroke-width="5"/></g><path d="M104 18h72a8 8 0 0 1 8 8v36a8 8 0 0 1-8 8h-52l-18 16v-16h-2a8 8 0 0 1-8-8v-36a8 8 0 0 1 8-8z" fill="#fff" stroke="${TINTA}" stroke-width="3"/><path d="M110 34h58M110 45h58M110 56h34" stroke="#3f74b5" stroke-width="4"/><path d="M96 121h94" stroke="#8a5a36" stroke-width="6"/><rect x="120" y="96" width="42" height="22" fill="#d9a35c"/><path d="M141 96v22" stroke="#fff" stroke-width="5"/>`,
  videoclub: `${cartel(8, 6, '#2b5876', '<circle cx="19" cy="21" r="10" fill="none" stroke="#fff" stroke-width="3"/>')}${cartel(53, 6, '#8a3b2a', '<path d="M19 8v24M11 25l8 9l8-9" fill="none" stroke="#fff" stroke-width="3"/>')}${cartel(98, 6, '#e0a42b', '<circle cx="19" cy="22" r="10" fill="#fff"/>')}${cartel(143, 6, '#3a2463', '<path d="M4 44v-18h8v-10h8v16h7v-8h7v20z" fill="#ffd34d"/>')}<path d="M0 121h190" stroke="#8a5a36" stroke-width="6"/>${[8, 24, 40, 56, 72, 88].map((x, i) => `<rect x="${x}" y="78" width="13" height="40" fill="${['#d9573f', '#3f74b5', '#f0b13c'][i % 3]}"/>`).join('')}<path d="M126 118v-34h42v34z" fill="#d9374a"/><path d="M133 84v34M147 84v34M161 84v34" stroke="#fff" stroke-width="5"/><path d="M124 84q4-16 14-9q8-13 17 0q12-6 14 9z" fill="#fff3cf"/>`,
};
const TIENDAS = {
  'pdf-editable': { oficio: 'Papelería', escaparate: 'papeleria', pared: '#e97e63', toldo: '#1f6f78', alto: 470, pisos: 'balcon' },
  'pdf-epub': { oficio: 'Librería', escaparate: 'libreria', pared: '#f2c057', toldo: '#b8402f', alto: 420, pisos: 'persianas' },
  'zarzaparrilla-ocr': { oficio: 'Fotos y copias', escaparate: 'fotos', pared: '#74b58f', toldo: '#22304a', alto: 500, pisos: 'balcon' },
  'bajar-subtitulos-esp-app': { oficio: 'Cine en versión original', escaparate: 'cine', pared: '#ea879d', toldo: '#22304a', alto: 440, pisos: 'marquesina' },
  'bajar-subtitulos-esp': { oficio: 'Recados', escaparate: 'recados', pared: '#8fb6e0', toldo: '#d9573f', alto: 400, pisos: 'persianas' },
  'recomendador-series': { oficio: 'Videoclub', escaparate: 'videoclub', pared: '#b79ad6', toldo: '#e0a42b', alto: 480, pisos: 'balcon' },
};
const PAREDES = ['#f0a35e', '#7fc4b8', '#e58fa6', '#a9bf62'];

export const tienda = (p, i) =>
  TIENDAS[p.id] ?? { oficio: 'Recién abierta', pared: PAREDES[i % PAREDES.length], toldo: ['#22304a', '#b8402f', '#1f6f78'][i % 3], alto: 410 + ((i * 37) % 80), pisos: i % 2 ? 'balcon' : 'persianas' };

const ventana = (x, y, tipo, encendida) => `<g transform="translate(${x} ${y})"><rect width="50" height="70" fill="#fff"/><rect x="5" y="5" width="40" height="60" class="${encendida ? 'cristal luz' : 'cristal'}"/><path d="M25 5v60M5 33h40" stroke="#fff" stroke-width="4"/>${
  tipo === 'persianas' ? '<path d="M-15 0h13v70h-13zM52 0h13v70h-13z" fill="#1f6f78"/><path d="M-13 12h9M-13 24h9M-13 36h9M-13 48h9M-13 60h9M54 12h9M54 24h9M54 36h9M54 48h9M54 60h9" stroke="#fff" stroke-width="2" opacity=".5"/>' : ''
}${tipo === 'balcon' ? `<path d="M-8 44h66M-8 72h66M-6 44v28M4 44v28M14 44v28M24 44v28M34 44v28M44 44v28M54 44v28" stroke="${TINTA}" stroke-width="3" fill="none"/><path d="M-4 44q6-14 12 0q6-12 12 0M34 44q6-14 12 0" fill="#3f8a5c"/>` : ''}</g>`;

/** Fachada de 340 × 520 con el suelo abajo. */
export function fachada(p, i) {
  const t = tienda(p, i);
  const y0 = 520 - t.alto;
  const letra = Math.min(33, Math.floor(292 / (p.corto.length * 0.74)));
  const pisos = [];
  for (let y = 520 - 330; y > y0 + 26; y -= 104) pisos.push(y - 14);
  const escaparate = ESCAPARATES[t.escaparate] ?? `<rect x="50" y="14" width="90" height="100" rx="14" fill="${t.toldo}"/><text x="95" y="90" text-anchor="middle" class="rotulo" font-size="72" fill="#fff">${e(p.corto.charAt(0))}</text><path d="M12 118v-30h26v30zM152 118v-24h28v24z" fill="#d9a35c"/><path d="M25 88v30M166 94v24" stroke="#d9374a" stroke-width="5"/>`;
  return `<svg viewBox="0 0 340 520" aria-hidden="true">
  <rect x="6" y="${y0}" width="328" height="${t.alto}" fill="${t.pared}"/><rect x="6" y="${y0}" width="328" height="${t.alto}" class="noche"/>
  <path d="M0 ${y0}h340v14h-340z" fill="#fff" class="cornisa"/>
  ${pisos.map((y, k) => [58, 145, 232].map((x, j) => ventana(x, y, t.pisos === 'marquesina' ? '' : t.pisos, (i + j + k * 2) % 3 === 0)).join('')).join('')}
  <rect x="6" y="262" width="328" height="258" fill="${TINTA}"/>
  <rect x="16" y="272" width="308" height="50" rx="4" fill="${t.toldo === TINTA ? '#3a4b6e' : t.toldo}"/>
  <text x="170" y="${297 + letra * 0.36}" text-anchor="middle" class="rotulo" font-size="${letra}" fill="#fff">${e(p.corto)}</text>
  ${t.pisos === 'marquesina' ? `<g class="bombillas">${Array.from({ length: 16 }, (_, k) => `<circle cx="${20 + k * 20}" cy="265" r="4.500"/>`).join('')}</g>` : ''}
  <rect x="18" y="362" width="206" height="140" class="cristal luz tienda-luz"/><g transform="translate(26 372)">${escaparate}</g><rect x="18" y="362" width="206" height="140" fill="none" stroke="#fff" stroke-width="5"/>
  <rect x="242" y="362" width="78" height="158" fill="${t.toldo === TINTA ? '#3a4b6e' : t.toldo}"/><rect x="252" y="374" width="58" height="86" class="cristal luz"/><circle cx="254" cy="486" r="5" fill="#ffd34d"/>
  <g class="abierto"><path d="M268 394l13-12l13 12" fill="none" stroke="${TINTA}" stroke-width="2"/><rect x="259" y="394" width="44" height="20" rx="3" fill="#fff"/><text x="281" y="409" text-anchor="middle" class="rotulo" font-size="11" fill="#1c6b3c">Pasa</text></g>
  <g class="persiana"><rect x="16" y="330" width="308" height="190" fill="#aeb7c2"/><path d="${Array.from({ length: 13 }, (_, k) => `M16 ${344 + k * 14}h308`).join('')}" stroke="#7d8896" stroke-width="3"/></g>
  <g class="toldo">${Array.from({ length: 11 }, (_, k) => `<path d="M${10 + k * 29.1} 326h29.100l${(k - 5) * 0.8} 30a14.500 11 0 0 1-29.100 0z" fill="${k % 2 ? '#fff' : t.toldo}"/>`).join('')}</g>
</svg>`;
}
export const seAlquila = `<svg viewBox="0 0 340 520" aria-hidden="true"><rect x="6" y="130" width="328" height="390" fill="#c9c3b8"/><rect x="6" y="130" width="328" height="390" class="noche"/><path d="M0 130h340v14h-340z" fill="#fff" class="cornisa"/>${[58, 145, 232].map((x) => ventana(x, 172, '', false)).join('')}
  <rect x="6" y="262" width="328" height="258" fill="${TINTA}"/><rect x="16" y="272" width="308" height="50" rx="4" fill="#5b6780"/><rect x="16" y="330" width="308" height="190" fill="#aeb7c2"/><path d="${Array.from({ length: 13 }, (_, k) => `M16 ${344 + k * 14}h308`).join('')}" stroke="#7d8896" stroke-width="3"/>
  <g transform="rotate(-4 170 420)"><rect x="66" y="376" width="208" height="84" fill="#ffd34d"/><text x="170" y="412" text-anchor="middle" class="rotulo" font-size="24" fill="${TINTA}">Próxima</text><text x="170" y="442" text-anchor="middle" class="rotulo" font-size="24" fill="${TINTA}">apertura</text></g></svg>`;

export const farola = '<svg class="farola" viewBox="0 0 50 300" aria-hidden="true"><path d="M25 300V60" stroke="#22304a" stroke-width="7"/><path d="M12 300h26l-5-16h-16z" fill="#22304a"/><path d="M10 26h30l-6 34h-18z" class="cristal luz" stroke="#22304a" stroke-width="4"/><path d="M8 26l17-16l17 16z" fill="#22304a"/></svg>';
export const arbol = '<svg class="arbol" viewBox="0 0 110 260" aria-hidden="true"><path d="M55 260V120" stroke="#7a4f30" stroke-width="12"/><circle cx="55" cy="74" r="50" class="copa"/><circle cx="30" cy="106" r="30" class="copa"/><circle cx="82" cy="104" r="28" class="copa"/></svg>';
export const robot = '<svg viewBox="0 0 120 150" aria-hidden="true"><g class="piernas"><path class="p1" d="M46 108v28h-12" /><path class="p2" d="M74 108v28h-12"/></g><path d="M40 26v-12a8 8 0 0 1 8-8h24a8 8 0 0 1 8 8v12" fill="none" stroke="#d9374a" stroke-width="9"/><rect x="4" y="52" width="14" height="30" rx="6" fill="#d9374a"/><rect x="102" y="52" width="14" height="30" rx="6" fill="#d9374a"/><rect x="14" y="24" width="92" height="86" rx="20" fill="#c3ccd8" stroke="#22304a" stroke-width="5"/><path d="M14 80h92" stroke="#22304a" stroke-width="5"/><rect x="24" y="38" width="72" height="30" rx="15" fill="#22304a"/><circle class="ojo" cx="42" cy="53" r="8"/><circle class="ojo" cx="74" cy="53" r="8"/><path d="M46 95h28" stroke="#22304a" stroke-width="7"/><rect x="26" y="74" width="11" height="14" rx="3" fill="#d9374a"/><rect x="83" y="74" width="11" height="14" rx="3" fill="#d9374a"/></svg>';
