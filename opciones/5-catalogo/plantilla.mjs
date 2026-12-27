// Opción 5: el catálogo. El índice se queda fijo a la izquierda y los proyectos pasan a la derecha.
import { e, icono } from '../../comun/html.mjs';
import { banco, condiciones, hechos, obtener, paginaDeEstudio, sistemasDe, tabla } from '../../comun/estudio.mjs';

export const nombre = 'El catálogo';
export const usaBase = true;
export const usaEstudio = true;
export const usaDemos = true;
export const estilosDeProyectos = (proyectos) => '\n' + proyectos.map((p, i) => `.p${i}{--color:${p.color}}`).join('\n') + '\n';

const proyecto = (p, i) => `
<article class="proyecto p${i}" id="${e(p.id)}" aria-labelledby="t-${e(p.id)}">
  <h2 id="t-${e(p.id)}">${e(p.nombre)}</h2>
  <p class="resumen">${e(p.resumen)}</p>
  ${banco(p)}
  <div class="detalle">${hechos(p)}${obtener(p)}</div>
</article>`;

export const pagina = (proyectos, t) =>
  paginaDeEstudio({
    t,
    color: '#0f3d36',
    fuentes: ['instrument-sans'],
    cuerpo: `<main class="marco">
  <nav class="panel" id="proyectos" aria-labelledby="h-proyectos"><div class="fijo">
    <h1 id="h-proyectos">Proyectos</h1>
    <ul>${proyectos.map((p, i) => `<li class="p${i}"><a href="#${e(p.id)}">${icono(p, 44)}<span><strong>${e(p.nombre)}</strong><small>${e(sistemasDe(p))}</small></span></a></li>`).join('')}</ul>
  </div></nav>
  <div class="paso">${proyectos.map(proyecto).join('')}
  ${tabla(proyectos, t)}
  ${condiciones(proyectos, t)}</div>
</main>`,
  });
