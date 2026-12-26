// Opción 1: el carro de herramientas. Cada proyecto es un cajón con una demostración.
import { COLUMNAS, GITHUB, acciones, bloques, documento, e, enlaceCodigo, hechos, icono, nuevaPestana, version } from '../../comun/html.mjs';

export const nombre = 'El carro';
export const usaDemos = true;
const MAXIMO_EN_EL_CARRO = 9;

/** En el carro caben nueve cajones: si hay más proyectos, van los nueve publicados más tarde, en su orden de siempre. */
export function enElCarro(proyectos) {
  const recientes = new Set([...proyectos].sort((a, b) => b.creado.localeCompare(a.creado)).slice(0, MAXIMO_EN_EL_CARRO));
  return proyectos.filter((p) => recientes.has(p));
}

export const estilosDeProyectos = (proyectos) =>
  '\n/* Color de la espuma de cada cajón */\n' + proyectos.map((p, i) => `.p${i}{--color:${p.color}}`).join('\n') +
  '\n' + enElCarro(proyectos).map((_, i) => `.lugar${i}{--i:${i}}`).join('') + `\n.carro{--n:${enElCarro(proyectos).length}}\n`;

const robot = `
<div class="robot" aria-hidden="true">
  <div class="caja">${'<i></i>'.repeat(9)}<b></b>
    <svg viewBox="62 326 388 138"><use href="#robot-caja"/></svg>
  </div>
  <div class="cabeza">
    <div class="asa"><i></i><i></i><i></i><i></i><i></i><svg viewBox="0 0 86 42"><path d="M10 44V24A14 14 0 0 1 24 10H62A14 14 0 0 1 76 24V44" fill="none" stroke="#141a24" stroke-width="20"/><path d="M10 44V24A14 14 0 0 1 24 10H62A14 14 0 0 1 76 24V44" fill="none" stroke="#ee4358" stroke-width="12"/><path d="M8 40V24A16 16 0 0 1 24 7.500H62" fill="none" stroke="#ffb3bb" stroke-width="2.500" stroke-linecap="round"/></svg></div>
    <div class="craneo">${'<i></i>'.repeat(9)}</div>
    <div class="oreja der"></div>
    <svg viewBox="20 120 472 216"><use href="#robot-cara"/>
      <g class="ojo"><circle cx="186" cy="236" r="47" fill="url(#luz)"/><circle cx="186" cy="236" r="31" fill="url(#iris)"/><circle cx="176" cy="225" r="9" fill="#fff"/></g>
      <g class="ojo"><circle cx="326" cy="236" r="47" fill="url(#luz)"/><circle cx="326" cy="236" r="31" fill="url(#iris)"/><circle cx="316" cy="225" r="9" fill="#fff"/></g>
      <g class="parpados"><rect x="140" y="186" width="92" height="100" rx="46"/><rect x="280" y="186" width="92" height="100" rx="46"/></g>
    </svg>
  </div>
</div>`;

const dibujos = `
<svg class="defs" width="0" height="0" aria-hidden="true"><defs>
  <linearGradient id="acero" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff"/><stop offset=".12" stop-color="#e3e9f0"/><stop offset=".55" stop-color="#b9c3d0"/><stop offset="1" stop-color="#97a3b3"/></linearGradient>
  <linearGradient id="acero2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#c3ccd8"/><stop offset=".5" stop-color="#97a3b3"/><stop offset="1" stop-color="#5c6879"/></linearGradient>
  <linearGradient id="rojo" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ff8b97"/><stop offset=".4" stop-color="#e0293f"/><stop offset="1" stop-color="#8d1023"/></linearGradient>
  <linearGradient id="visor" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#05080d"/><stop offset="1" stop-color="#1d2736"/></linearGradient>
  <radialGradient id="iris" cx=".5" cy=".45" r=".6"><stop offset="0" stop-color="#fff"/><stop offset=".35" stop-color="#ffd34d"/><stop offset="1" stop-color="#e88a00"/></radialGradient>
  <radialGradient id="luz"><stop offset=".55" stop-color="#ffc21a" stop-opacity=".55"/><stop offset="1" stop-color="#ffc21a" stop-opacity="0"/></radialGradient>
  <g id="robot-cara"><rect x="26" y="208" width="46" height="104" rx="16" fill="url(#rojo)" stroke="#141a24" stroke-width="8"/>
    <path d="M66 332 V188 a58 58 0 0 1 58 -58 H388 a58 58 0 0 1 58 58 V332 Z" fill="url(#acero)" stroke="#141a24" stroke-width="8"/>
    <path d="M82 188 a46 46 0 0 1 46 -42 H384 a46 46 0 0 1 46 42" fill="none" stroke="#fff" stroke-opacity=".8" stroke-width="6" stroke-linecap="round"/>
    <rect x="106" y="176" width="300" height="120" rx="60" fill="url(#visor)" stroke="#141a24" stroke-width="8"/>
    <rect x="112" y="304" width="46" height="28" rx="8" fill="url(#rojo)" stroke="#141a24" stroke-width="7"/><rect x="354" y="304" width="46" height="28" rx="8" fill="url(#rojo)" stroke="#141a24" stroke-width="7"/></g>
  <g id="robot-caja"><path d="M66 332 H446 V402 a56 56 0 0 1 -56 56 H122 a56 56 0 0 1 -56 -56 Z" fill="url(#acero2)" stroke="#141a24" stroke-width="8"/>
    <path d="M72 342 H440" stroke="#fff" stroke-opacity=".6" stroke-width="5"/>
    <rect x="112" y="334" width="46" height="34" rx="8" fill="url(#rojo)" stroke="#141a24" stroke-width="7"/><rect x="354" y="334" width="46" height="34" rx="8" fill="url(#rojo)" stroke="#141a24" stroke-width="7"/>
    <rect x="184" y="370" width="144" height="54" rx="16" fill="#141a24"/>${[198, 224, 250, 276, 302].map((x) => `<rect x="${x}" y="381" width="13" height="32" rx="5" fill="url(#acero)"/>`).join('')}
    <circle cx="98" cy="418" r="7" fill="#141a24" fill-opacity=".5"/><circle cx="414" cy="418" r="7" fill="#141a24" fill-opacity=".5"/></g>
</defs></svg>`;

const cajonDelCarro = (p, lugar, i) => `
<a class="cajon p${i} lugar${lugar}" href="#${e(p.id)}" data-id="${e(p.id)}">
  <span class="movil"><span class="bandeja" aria-hidden="true">${icono(p, 120)}</span><span class="costado" aria-hidden="true"></span>
  <span class="frente"><span class="tirador" aria-hidden="true"></span><span class="etiqueta">${icono(p, 40)}<span>${e(p.corto)}</span></span></span></span>
</a>`;

const carro = (proyectos) => `
<nav class="escena" aria-label="Proyectos">
  <div class="carro">
    <div class="sombra" aria-hidden="true"></div>
    <div class="fondo" aria-hidden="true"></div><div class="lado" aria-hidden="true"></div><div class="lado bajera" aria-hidden="true"></div><div class="encima" aria-hidden="true"></div>
    <div class="ruedas" aria-hidden="true"><i></i><i></i><i></i></div>
    ${robot}
    ${enElCarro(proyectos).map((p, lugar) => cajonDelCarro(p, lugar, proyectos.indexOf(p))).join('')}
  </div>
</nav>`;

const tareas = (proyectos) => {
  const alEmpezar = enElCarro(proyectos);
  return proyectos.flatMap((p, i) =>
    (p.tareas.length ? p.tareas : [p.nombre]).map((t, n) => {
      const visible = n === 0 && alEmpezar.includes(p);
      return `<li class="p${i}"${visible ? '' : ' hidden'} data-inicio="${visible ? 'si' : ''}" data-id="${e(p.id)}" data-busca="${e(`${t} ${p.nombre} ${p.resumen} ${p.busqueda}`)}"><a href="#${e(p.id)}">${icono(p, 32)}<span>${e(t)}</span></a></li>`;
    }),
  );
};

const demoGeneral = (p) => `<div class="hueco-icono">${icono(p, 220)}</div>`;

const cajon = (p, i) => `
<article class="herramienta p${i}${i % 2 ? ' inversa' : ''}" id="${e(p.id)}" aria-labelledby="t-${e(p.id)}" tabindex="-1">
  <div class="interior">
    <div class="hueco">${p.demo ? `<p class="pista" id="pista-${e(p.id)}">${e(p.probar ?? '')}</p><div class="demo demo-${e(p.id)}">${p.demo}</div>` : demoGeneral(p)}</div>
    <div class="ficha">
      <h3 id="t-${e(p.id)}">${icono(p, 56)}<span>${e(p.nombre)}</span></h3>
      <p class="resumen">${e(p.resumen)}</p>
      ${hechos(p)}${acciones(p)}
    </div>
  </div>
  <div class="labio"><span class="tirador" aria-hidden="true"></span>
    <p>${version(p)}</p>
    ${enlaceCodigo(p)}</div>
</article>`;

const tabla = (proyectos) => {
  const columnas = COLUMNAS.filter((s) => proyectos.some((p) => p.para.includes(s)));
  return `<table><caption class="oculto">Dónde funciona cada proyecto</caption>
  <thead><tr><th scope="col">Proyecto</th>${columnas.map((c) => `<th scope="col" class="c">${c}</th>`).join('')}<th scope="col">¿Usa internet?</th></tr></thead>
  <tbody>${proyectos
    .map(
      (p, i) => `<tr class="p${i}"><th scope="row"><a href="#${e(p.id)}">${icono(p, 32)}<span>${e(p.nombre)}</span></a></th>${columnas
        .map((c) => (p.para.includes(c) ? `<td class="c si" data-l="${c}"><span class="oculto">Sí</span></td>` : `<td class="c no" data-l="${c}"><span class="oculto">No</span></td>`))
        .join('')}<td class="red">${e(p.internet ?? 'Consulta su documentación')}</td></tr>`,
    )
    .join('')}</tbody></table>`;
};

export const pagina = (proyectos, t) =>
  documento({
    textos: t,
    color: '#bf1529',
    fuentes: ['archivo'],
    cuerpo: `<a class="saltar" href="#herramientas">Saltar a los proyectos</a>
${dibujos}
<header class="portada">
  <div class="barra"><a class="marca" href="./">dmgtools</a>
    <nav aria-label="Secciones"><a href="#herramientas">Proyectos</a><a href="#sistemas">Dónde funcionan</a><a href="${GITHUB}" ${nuevaPestana}>GitHub</a></nav></div>
  <div class="entrada">
    <div class="intro">
      <h1>${e(t.titular)}</h1>
      <p class="lema">${e(t.lema)} Elige un cajón y prueba cada uno en esta misma página.</p>
      <div class="buscador">
        <label for="buscar">${e(t.buscar)}</label>
        <input id="buscar" type="search" placeholder="${e(t.ejemplo)}" autocomplete="off" spellcheck="false">
        <ul class="tareas">${tareas(proyectos).join('')}</ul>
        <p class="nada" hidden>${e(t.nada)} <a href="${GITHUB}" ${nuevaPestana}>Mira lo que hay en GitHub</a>.</p>
        <p class="oculto" id="cuantos" role="status"></p>
      </div>
    </div>
    ${carro(proyectos)}
  </div>
</header>
<main>
  <section class="herramientas" id="herramientas" aria-labelledby="h-herramientas">
    <h2 id="h-herramientas">Pruébalos aquí</h2>
    <p class="bajo">Cada cajón trae una muestra que funciona en esta página. Son ejemplos inventados: no se sube ni se guarda nada.</p>
    ${proyectos.map(cajon).join('')}
    <div class="libre"><span class="tirador" aria-hidden="true"></span><p><strong>Este cajón está libre.</strong> El próximo proyecto que se publique aparecerá aquí.</p></div>
  </section>
  <section class="sistemas" id="sistemas" aria-labelledby="h-sistemas">
    <h2 id="h-sistemas">${e(t.sistemas)}</h2>
    ${tabla(proyectos)}
  </section>
  <section class="comun" aria-labelledby="h-comun">
    <h2 id="h-comun">${e(t.comun.titulo)}</h2>
    <div class="tres">${bloques(t, proyectos)}</div>
  </section>
</main>
<footer>
  <p><strong>${e(t.aviso.titulo)}</strong> ${e(t.aviso.texto)}</p>
  <p><a href="${GITHUB}" ${nuevaPestana}>${GITHUB.slice(8)}</a></p>
</footer>`,
  });
