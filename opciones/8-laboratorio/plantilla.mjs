// Opción 8: el laboratorio. Un selector y un banco de pruebas: el proyecto elegido se ve entero, sin bajar.
import { e, icono } from '../../comun/html.mjs';
import { banco, condiciones, hechos, obtener, paginaDeEstudio, tabla } from '../../comun/estudio.mjs';

export const nombre = 'El laboratorio';
export const usaBase = true;
export const usaEstudio = true;
export const usaDemos = true;
export const estilosDeProyectos = (proyectos) => '\n' + proyectos.map((p, i) => `.p${i}{--color:${p.color}}`).join('\n') + '\n';

const proyecto = (p, i) => `
<article class="proyecto p${i}" id="${e(p.id)}" aria-labelledby="t-${e(p.id)}">
  <div class="que"><h2 id="t-${e(p.id)}" tabindex="-1">${e(p.nombre)}</h2><p class="resumen">${e(p.resumen)}</p>${hechos(p)}</div>
  ${banco(p)}
  ${obtener(p)}
</article>`;

export const pagina = (proyectos, t) =>
  paginaDeEstudio({
    t,
    color: '#d3d6d8',
    fuentes: ['barlow', 'barlow-media', 'barlow-fuerte'],
    cuerpo: `<main>
  <section class="aparato" id="proyectos" aria-labelledby="h-proyectos"><h1 class="oculto" id="h-proyectos">Proyectos de dmgtools</h1>
    <nav class="selector" aria-label="Índice de proyectos">${proyectos.map((p, i) => `<a class="p${i}" href="#${e(p.id)}">${icono(p, 40)}<span>${e(p.nombre)}</span></a>`).join('')}</nav>
    ${proyectos.map(proyecto).join('')}
  </section>
  ${tabla(proyectos, t)}
  ${condiciones(proyectos, t)}
</main>`,
  });
