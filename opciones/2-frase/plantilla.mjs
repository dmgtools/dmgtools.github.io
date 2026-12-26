// Opción 2: la frase. El visitante completa «Tengo… y quiero…» y la página entera cambia al proyecto que lo hace.
import { COLUMNAS, GITHUB, acciones, bloques, documento, e, enlaceCodigo, hechos, icono, nuevaPestana, version } from '../../comun/html.mjs';
import { escenas, frasesDe } from './escenas.mjs';

export const nombre = 'La frase';
export const usaBase = true;
export const soloClaro = true;
const COLORES = ['#ff9fc6', '#8fd0ff', '#ffb43d', '#7fe0ad', '#c8b4ff', '#ff8e70', '#ffe14d', '#8ee3e3'];

export const estilosDeProyectos = (proyectos) => '\n' + proyectos.map((p, i) => `.p${i}{--color:${COLORES[i % COLORES.length]}}`).join('\n') + '\n';

const comparar = (p) =>
  escenas[p.id]
    ? `<div class="comparar"><div class="lado despues" aria-hidden="true">${escenas[p.id].despues}<span class="cual">Después</span></div><div class="lado antes" aria-hidden="true">${escenas[p.id].antes}<span class="cual">Antes</span></div>
      <span class="raya" aria-hidden="true"></span><input type="range" min="0" max="100" value="34" aria-label="Comparar el antes y el después de ${e(p.nombre)}"></div>`
    : `<div class="solo-icono">${icono(p, 200)}</div>`;

const resultado = (p, i) => `
<article class="resultado p${i}" id="${e(p.id)}" data-i="${i}" aria-labelledby="t-${e(p.id)}">
  <div class="datos">
    <h2 id="t-${e(p.id)}">${icono(p, 52)}<span>${e(p.nombre)}</span></h2>
    <p class="resumen">${e(p.resumen)}</p>${acciones(p, 'h3')}
    <p class="ficha">${version(p)}. ${enlaceCodigo(p)}</p>
  </div>
  ${comparar(p)}
  ${hechos(p)}
</article>`;

export function pagina(proyectos, t) {
  const frases = proyectos.flatMap((p, i) => frasesDe(p).map(([tengo, quiero]) => ({ tengo, quiero, p, i })));
  const tengos = [...new Set(frases.map((f) => f.tengo))];
  return documento({
    textos: t,
    color: COLORES[0],
    fuentes: ['young-serif', 'schibsted'],
    cuerpo: `<a class="saltar" href="#resultados">Saltar a los programas</a>
<header class="arriba">
  <a class="marca" href="./">dmgtools</a>
  <nav aria-label="Secciones"><a href="#todo">Todo</a><a href="#sistemas">Dónde funciona</a><a href="${GITHUB}" ${nuevaPestana}>GitHub</a></nav>
</header>
<main>
  <section class="pregunta" aria-labelledby="titular">
    <div class="linea"><h1 id="titular">${e(t.titular)}</h1><button type="button" class="azar">Sorpréndeme</button></div>
    <p class="frase">Tengo <button type="button" class="hueco" popovertarget="lista-tengo" data-tengo>${e(frases[0].tengo)}</button> y&nbsp;quiero <button type="button" class="hueco" popovertarget="lista-quiero" data-quiero>${e(frases[0].quiero)}</button></p>
    <div class="lista" id="lista-tengo" popover><p>Tengo…</p><ul>${tengos.map((x) => `<li><button type="button" data-v="${e(x)}">${e(x)}</button></li>`).join('')}</ul></div>
    <div class="lista" id="lista-quiero" popover><p>Y quiero…</p><ul>${frases.map((f) => `<li data-de="${e(f.tengo)}"><button type="button" data-v="${e(f.quiero)}" data-id="${e(f.p.id)}">${e(f.quiero)}</button></li>`).join('')}</ul></div>
    <p class="oculto" role="status" id="dicho"></p>
  </section>
  <section id="resultados" aria-label="Programas">${proyectos.map(resultado).join('')}</section>
  <section class="todo" id="todo" aria-labelledby="h-todo">
    <h2 id="h-todo">${e(t.proyectos)}</h2>
    <p class="lema">${e(t.lema)}</p>
    <ul>${frases.map((f) => `<li class="p${f.i}"><a href="#${e(f.p.id)}" data-tengo="${e(f.tengo)}" data-quiero="${e(f.quiero)}"><span>Tengo ${e(f.tengo)} y quiero ${e(f.quiero)}</span> <b>${e(f.p.corto)}</b></a></li>`).join('')}</ul>
  </section>
  <section class="sistemas" id="sistemas" aria-labelledby="h-sistemas">
    <h2 id="h-sistemas">${e(t.sistemas)}</h2>
    <div class="columnas">${COLUMNAS.map((s) => [s, proyectos.map((p, i) => ({ p, i })).filter(({ p }) => p.para.includes(s))]).filter(([, ps]) => ps.length).map(([s, ps]) => `<div data-sistema="${s}" class="columna"><h3>${s === 'Navegador' ? 'En el navegador' : `Con ${s}`}</h3><ul>${ps.map(({ p, i }) => `<li class="p${i}"><a href="#${e(p.id)}">${icono(p, 28)}<span>${e(p.nombre)}</span></a></li>`).join('')}</ul></div>`).join('')}</div>
    <h3 class="internet">¿Necesitan internet?</h3>
    <dl>${proyectos.map((p) => `<div><dt>${e(p.nombre)}</dt><dd>${e(p.internet ?? 'Consulta su documentación')}</dd></div>`).join('')}</dl>
  </section>
  <section class="comun" aria-labelledby="h-comun">
    <h2 id="h-comun">${e(t.comun.titulo)}</h2>
    <div class="tres">${bloques(t, proyectos)}</div>
  </section>
</main>
<footer><p><strong>${e(t.aviso.titulo)}</strong> ${e(t.aviso.texto)}</p><p><a href="${GITHUB}" ${nuevaPestana}>${GITHUB.slice(8)}</a></p></footer>`,
  });
}
