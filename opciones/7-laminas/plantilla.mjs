// Opción 7: las láminas. Un tablero de color hace de índice y cada proyecto tiene una lámina a sangre del mismo tono.
import { e, icono } from '../../comun/html.mjs';
import { banco, condiciones, hechos, obtener, paginaDeEstudio, sistemasDe, tabla } from '../../comun/estudio.mjs';
import { dibujo } from './dibujos.mjs';

export const nombre = 'Las láminas';
export const usaBase = true;
export const usaEstudio = true;
export const usaDemos = true;

// Tonos de la misma luz, para que ninguno mande: [lámina, su versión honda, su versión clara]. Van por orden, no por proyecto:
// así dos vecinos nunca salen iguales, y un proyecto nuevo coge el siguiente
export const TONOS = [
  ['#3d3b8b', '#201e51', '#e4e6fa'], ['#0f4e69', '#032a3c', '#deeaf0'], ['#663d12', '#391f05', '#f0e6dd'], ['#195344', '#082e24', '#e0ebe7'],
  ['#66325c', '#3a1833', '#f0e3ed'], ['#7a2822', '#46120e', '#f7e3df'], ['#194781', '#08264b', '#dfe9f7'], ['#474c1c', '#26290a', '#e7e9df'],
];
export const estilosDeProyectos = (proyectos) =>
  '\n' + proyectos.map((p, i) => { const [tono, hondo, claro] = TONOS[i % TONOS.length]; return `.p${i}{--color:${p.color};--tono:${tono};--hondo:${hondo};--claro:${claro}}`; }).join('\n') + '\n';

const lamina = (p, i) => `
<article class="lamina p${i}" id="${e(p.id)}" aria-labelledby="t-${e(p.id)}">
  <div class="campo">
    <div class="que">${icono(p, 72)}<h2 id="t-${e(p.id)}">${e(p.nombre)}</h2><p class="resumen">${e(p.resumen)}</p></div>
    ${banco(p)}
  </div>
  <div class="franja">${hechos(p)}${obtener(p)}</div>
</article>`;

export const pagina = (proyectos, t) =>
  paginaDeEstudio({
    t,
    color: '#ffffff',
    fuentes: ['mona-sans'],
    cuerpo: `<main>
  <nav class="tablero" id="proyectos" aria-labelledby="h-proyectos"><h1 class="oculto" id="h-proyectos">Proyectos de dmgtools</h1>
    ${proyectos.map((p, i) => `<a class="p${i}" href="#${e(p.id)}"><span><strong>${e(p.nombre)}</strong><small>${e(sistemasDe(p))}</small></span>${dibujo(p)}</a>`).join('')}
  </nav>
  ${proyectos.map(lamina).join('')}
  ${tabla(proyectos, t)}
  ${condiciones(proyectos, t)}
</main>`,
  });
