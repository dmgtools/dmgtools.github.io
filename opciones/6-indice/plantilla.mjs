// Opción 6: el índice. Los nombres llenan la pantalla y cada uno se despliega en su sitio.
import { e } from '../../comun/html.mjs';
import { banco, condiciones, hechos, obtener, paginaDeEstudio, sistemasDe, tabla } from '../../comun/estudio.mjs';

export const nombre = 'El índice';
export const usaBase = true;
export const usaEstudio = true;
export const usaDemos = true;
export const estilosDeProyectos = (proyectos) => '\n' + proyectos.map((p, i) => `.p${i}{--color:${p.color}}`).join('\n') + '\n';

// <details> se abre también sin JavaScript
const proyecto = (p, i) => `
<article class="p${i}" id="${e(p.id)}" aria-labelledby="t-${e(p.id)}"><details>
  <summary><h2 id="t-${e(p.id)}">${e(p.nombre)}</h2><span class="para">${e(sistemasDe(p))}</span><span class="signo" aria-hidden="true"></span></summary>
  <div class="abierto">
    ${banco(p)}
    <div class="ficha"><p class="resumen">${e(p.resumen)}</p>${hechos(p)}${obtener(p)}</div>
  </div>
</details></article>`;

export const pagina = (proyectos, t) =>
  paginaDeEstudio({
    t,
    color: '#ffffff',
    fuentes: ['literata'],
    cuerpo: `<main>
  <section class="indice" id="proyectos" aria-labelledby="h-proyectos"><h1 class="oculto" id="h-proyectos">Proyectos de dmgtools</h1>
    ${proyectos.map(proyecto).join('')}
    <p class="todos"><button type="button" hidden>Abrir todos</button></p>
  </section>
  ${tabla(proyectos, t)}
  ${condiciones(proyectos, t)}
</main>`,
  });
