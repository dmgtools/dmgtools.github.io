// Opción 3: la calle. Cada proyecto es una tienda; se recorre a lo ancho y se entra a probar.
import { COLUMNAS, GITHUB, acciones, bloques, documento, e, enlaceCodigo, hechos, icono, nuevaPestana, palabras, version } from '../../comun/html.mjs';
import { arbol, fachada, farola, robot, seAlquila, tienda } from './tiendas.mjs';

export const nombre = 'La calle';
export const usaBase = true;
export const usaDemos = true;
export const estilosDeProyectos = (proyectos) => '\n' + proyectos.map((p, i) => `.p${i}{--color:${tienda(p, i).pared}}`).join('\n') + '\n';

const interior = (p, i) => `
<article class="interior p${i}" id="${e(p.id)}" aria-labelledby="t-${e(p.id)}">
  <header><p class="oficio">${e(tienda(p, i).oficio)}</p><h3 id="t-${e(p.id)}" tabindex="-1">${icono(p, 48)}<span>${e(p.nombre)}</span></h3></header>
  <div class="mostrador">${p.demo ? `<p class="pista">${e(p.probar ?? '')}</p><div class="demo demo-${e(p.id)}">${p.demo}</div>` : `<div class="solo-icono">${icono(p, 180)}</div>`}</div>
  <div class="dependiente">
    <p class="resumen">${e(p.resumen)}</p>${acciones(p)}${hechos(p)}
    <p class="ficha">${version(p)}. ${enlaceCodigo(p)}</p>
  </div>
</article>`;

export const pagina = (proyectos, t) =>
  documento({
    textos: t,
    color: '#7fd4e6',
    fuentes: ['bungee', 'overpass'],
    cuerpo: `<a class="saltar" href="#tiendas">Saltar a los programas</a>
<div class="barrio">
  <header class="cielo">
    <div class="barra"><a class="marca" href="./">dmgtools</a><nav aria-label="Secciones"><a href="#sistemas">Dónde funcionan</a><a href="${GITHUB}" ${nuevaPestana}>GitHub</a></nav></div>
    <div class="bienvenida">
      <div><h1>${e(t.titular)}</h1><p class="lema">${e(t.lema)}</p></div>
      <div class="buscador" role="search"><label for="buscar">${e(t.buscar)}</label><input id="buscar" type="search" data-nada="${e(t.nada)}" placeholder="${e(t.ejemplo)}" autocomplete="off" spellcheck="false"><p id="cuantos" role="status">Las tiendas que no lo tengan bajan la persiana.</p></div>
    </div>
  </header>
  <div class="astro" aria-hidden="true"></div>
  <div class="lejos" aria-hidden="true"></div>
  <section class="calle" id="tiendas" aria-label="Calle con los programas" tabindex="0">
    <ul>${proyectos
      .map((p, i) => `<li class="p${i}"><a class="tienda" href="#${e(p.id)}" data-id="${e(p.id)}" data-busca="${palabras(p)} ${e(tienda(p, i).oficio)}">${fachada(p, i)}<span class="oculto">${e(tienda(p, i).oficio)}: ${e(p.nombre)}. ${e(p.tareas[0] ?? '')}</span><span class="reclamo" aria-hidden="true">${e(p.tareas[0] ?? tienda(p, i).oficio)}</span></a>${i % 2 ? arbol : farola}</li>`)
      .join('')}<li class="libre">${seAlquila}<span class="oculto">El próximo programa abrirá aquí.</span></li></ul>
  </section>
  <div class="calzada"><button type="button" data-paso="-1"><span aria-hidden="true">‹</span><span class="oculto">Tiendas anteriores</span></button><div class="paseante">${robot}</div><button type="button" data-paso="1"><span aria-hidden="true">›</span><span class="oculto">Tiendas siguientes</span></button></div>
</div>
<main>
  <section class="interiores" aria-labelledby="h-interiores"><h2 id="h-interiores">${e(t.proyectos)}</h2>${proyectos.map(interior).join('')}</section>
  <section class="sistemas" id="sistemas" aria-labelledby="h-sistemas">
    <h2 id="h-sistemas">${e(t.sistemas)}</h2>
    <ul class="senales">${COLUMNAS.map((s) => [s, proyectos.filter((p) => p.para.includes(s))]).filter(([, ps]) => ps.length).map(([s, ps]) => `<li data-sistema="${s}"><h3>${s}</h3><ul>${ps.map((p) => `<li><a href="#${e(p.id)}">${icono(p, 30)}<span>${e(p.corto)}</span></a></li>`).join('')}</ul></li>`).join('')}</ul>
    <h3 class="red">Si necesitan internet</h3>
    <dl>${proyectos.map((p) => `<div><dt>${e(p.nombre)}</dt><dd>${e(p.internet ?? 'Consulta su documentación')}</dd></div>`).join('')}</dl>
  </section>
  <section class="comun" aria-labelledby="h-comun"><h2 id="h-comun">${e(t.comun.titulo)}</h2><div class="tres">${bloques(t, proyectos)}</div></section>
</main>
<footer><p><strong>${e(t.aviso.titulo)}</strong> ${e(t.aviso.texto)}</p><p><a href="${GITHUB}" ${nuevaPestana}>${GITHUB.slice(8)}</a></p></footer>
<dialog class="dentro" aria-label="Interior de la tienda"><div class="puerta"><button type="button" data-otra="-1">Tienda anterior</button><button type="button" data-otra="1">Tienda siguiente</button><button type="button" class="salir">Salir a la calle</button></div><div class="sala"></div></dialog>`,
  });
