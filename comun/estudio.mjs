// Piezas de HTML que comparten los diseños de estudio (5 a 8): la barra con el robot, el banco de pruebas y el final de la página.
import { COLUMNAS, GITHUB, acciones, bloques, documento, e, enlaceCodigo, hechos, icono, nuevaPestana, version } from './html.mjs';
import { dibujos, robot } from './robot.mjs';

const barra = (t) => `<a class="saltar" href="#proyectos">Saltar a los proyectos</a>${dibujos}
<header class="barra"><a class="marca" href="./">${robot}<span>dmgtools</span></a>
  <nav aria-label="Secciones"><a class="ancha" href="#proyectos">Proyectos</a><a class="ancha" href="#sistemas">${e(t.sistemas)}</a><a href="${GITHUB}" ${nuevaPestana}>GitHub</a></nav></header>`;

/** Donde se prueba el proyecto: su demostración o, si no tiene, su icono. */
export const banco = (p) =>
  p.demo
    ? `<div class="banco">${p.probar ? `<p class="pista">${e(p.probar)}</p>` : ''}<div class="demo demo-${e(p.id)}" data-demo="${e(p.id)}">${p.demo}</div></div>`
    : `<div class="banco sin-demo">${icono(p, 160)}</div>`;

export const sistemasDe = (p) => p.para.join(', ');
export const datos = (p) => `<p class="datos"><span>${version(p)}</span> ${enlaceCodigo(p)}</p>`;
export const obtener = (p, encabezado = 'h3') => `<div class="obtener">${acciones(p, encabezado)}${datos(p)}</div>`;
export { hechos };

const OK = '<svg class="ok" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12.500l5.500 5.500L20 6.500"/></svg>';

export const tabla = (proyectos, t) => {
  const columnas = COLUMNAS.filter((s) => proyectos.some((p) => p.para.includes(s)));
  const celda = (p, c) =>
    p.para.includes(c)
      ? `<td class="c si" data-l="${c}">${OK}<span class="oculto">Sí</span>${p.notas[c] ? `<small>${e(p.notas[c])}</small>` : ''}</td>`
      : `<td class="c no" data-l="${c}"><span class="oculto">No</span></td>`;
  return `<section class="sistemas" id="sistemas" aria-labelledby="h-sistemas"><h2 id="h-sistemas">${e(t.sistemas)}</h2>
  <table><caption class="oculto">Dónde funciona cada proyecto</caption>
  <thead><tr><th scope="col">Proyecto</th>${columnas.map((c) => `<th scope="col" class="c">${c}</th>`).join('')}<th scope="col">¿Usa internet?</th></tr></thead>
  <tbody>${proyectos.map((p) => `<tr><th scope="row"><a href="#${e(p.id)}">${icono(p, 32)}<span>${e(p.nombre)}</span></a></th>${columnas.map((c) => celda(p, c)).join('')}<td class="red">${e(p.internet ?? 'Consulta su documentación')}</td></tr>`).join('')}</tbody></table>
  ${proyectos.some((p) => Object.values(p.notas).includes('PWA')) ? '<p class="nota">PWA: aplicación web progresiva. Se instala desde el navegador, sin pasar por una tienda de aplicaciones.</p>' : ''}</section>`;
};

export const condiciones = (proyectos, t) => `<section class="comun" aria-labelledby="h-comun"><h2 id="h-comun">${e(t.comun.titulo)}</h2><div class="tres">${bloques(t, proyectos)}</div></section>`;

/** La página entera. Los textos de entrada (titular, lema y buscador) no salen en estos diseños: empiezan por el índice. */
export const paginaDeEstudio = ({ t, color, fuentes, cuerpo }) =>
  documento({
    textos: { ...t, titulo: 'dmgtools' },
    color,
    fuentes,
    cuerpo: `${barra(t)}
${cuerpo}
<footer><p><strong>${e(t.aviso.titulo)}</strong> ${e(t.aviso.texto)}</p><p><a href="${GITHUB}" ${nuevaPestana}>${GITHUB.slice(8)}</a></p></footer>`,
  });
