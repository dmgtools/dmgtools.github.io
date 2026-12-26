// Opción 4: el manual. Índice con filtros a la izquierda y ficha técnica a la derecha.
import { COLUMNAS, GITHUB, acciones, bloques, documento, e, enlaceCodigo, fecha, hechos, icono, nuevaPestana, palabras } from '../../comun/html.mjs';
import { pasos, robot } from './dibujos.mjs';

export const nombre = 'El manual';
export const usaBase = true;
export const estilosDeProyectos = (proyectos) => '\n' + proyectos.map((p, i) => `.p${i}{--color:${p.color}}`).join('\n') + '\n';

const sinInstalar = (p) => p.enNavegador || p.descargas.some((d) => d.archivos.some((a) => a.detalle === 'Sin instalar'));
const cumple = (p) => [...p.para, p.sinInternet && 'Sin internet', sinInstalar(p) && 'Sin instalar'].filter(Boolean);
const dato = (nombre, valor) => (valor ? `<div><dt>${nombre}</dt><dd>${e(valor)}</dd></div>` : '');
const SI = '<svg class="si" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 13l6 6L21 5"/></svg><span class="oculto">Sí</span>';

const ficha = (p, i) => `
<article class="ficha p${i}" id="${e(p.id)}" aria-labelledby="t-${e(p.id)}">
  <header><span class="globo" aria-hidden="true">${i + 1}</span><div><h3 id="t-${e(p.id)}" tabindex="-1">${e(p.nombre)}</h3><p class="resumen">${e(p.resumen)}</p></div>${icono(p, 72)}</header>
  <h4>Pasos</h4><ol class="pasos">${pasos(p)}</ol>
  <div class="mitades">
    <div><h4>Obtener el programa</h4>${acciones(p)}<p class="codigo">${enlaceCodigo(p)}</p></div>
    <div><h4>Datos</h4><dl>${dato('Versión', p.version?.numero)}${dato(p.version ? 'Fecha' : 'Publicado', fecha(p.version?.fecha ?? p.creado))}${dato('Sistemas', p.para.join(', '))}${dato('Uso de internet', p.internet)}${dato('Lenguaje', p.lenguaje)}${dato('Licencia', p.licencia)}</dl></div>
  </div>
  ${p.hechos.length ? `<h4>Características</h4>${hechos(p)}` : ''}
</article>`;

export const pagina = (proyectos, t) => {
  const sistemas = COLUMNAS.filter((s) => proyectos.some((p) => p.para.includes(s)));
  const filtros = [...sistemas, 'Sin internet', 'Sin instalar'].filter((f) => proyectos.some((p) => cumple(p).includes(f)));
  return documento({
    textos: t,
    color: '#1a35d4',
    fuentes: ['b612', 'b612-negrita'],
    cuerpo: `<a class="saltar" href="#programas">Saltar a los programas</a>
<header class="barra"><a class="marca" href="./">dmgtools</a><nav aria-label="Secciones"><a href="#programas">${e(t.proyectos)}</a><a href="#sistemas">${e(t.sistemas)}</a><a href="${GITHUB}" ${nuevaPestana}>GitHub</a></nav></header>
<main>
  <section class="portada">
    <div class="texto"><h1>${e(t.titular)}</h1><p class="lema">${e(t.lema)}</p><button type="button" class="montar" hidden>Montar el robot</button></div>
    <div class="plano">${robot(proyectos)}</div>
  </section>
  <section class="programas" id="programas" aria-labelledby="h-programas">
    <h2 id="h-programas">${e(t.proyectos)}</h2>
    <div class="mandos" role="search">
      <div class="busca"><label for="buscar">${e(t.buscar)}</label><input id="buscar" type="search" placeholder="${e(t.ejemplo)}" autocomplete="off" spellcheck="false" aria-describedby="cuantos"></div>
      <div class="filtros" role="group" aria-label="Condiciones">${filtros.map((f) => `<button type="button" aria-pressed="false" data-filtro="${e(f)}">${e(f)}</button>`).join('')}</div>
    </div>
    <div class="consulta">
      <div class="lado"><p id="cuantos" role="status" data-nada="${e(t.nada)}">${proyectos.length} programas</p>
        <ol class="indice">${proyectos.map((p, i) => `<li><a href="#${e(p.id)}" data-id="${e(p.id)}" data-cumple="${e(cumple(p).join('|'))}" data-busca="${palabras(p)}"><span class="globo" aria-hidden="true">${i + 1}</span><span><strong>${e(p.corto)}</strong><small>${e(p.tareas[0] ?? 'Programa nuevo')}</small></span></a></li>`).join('')}</ol>
        <p class="teclas">Teclado: <kbd>/</kbd> para buscar, <kbd>↑</kbd> y <kbd>↓</kbd> para cambiar de ficha.</p></div>
      <div class="fichas">${proyectos.map(ficha).join('')}</div>
    </div>
  </section>
  <section class="sistemas" id="sistemas" aria-labelledby="h-sistemas">
    <h2 id="h-sistemas">${e(t.sistemas)}</h2>
    <div class="rollo" tabindex="0" role="region" aria-label="Tabla: ${e(t.sistemas)}"><table><thead><tr><th scope="col">Programa</th>${sistemas.map((s) => `<th scope="col" data-sistema="${s}">${s}</th>`).join('')}<th scope="col">Uso de internet</th></tr></thead>
    <tbody>${proyectos.map((p) => `<tr><th scope="row"><a href="#${e(p.id)}">${e(p.nombre)}</a></th>${sistemas.map((s) => `<td data-sistema="${s}">${p.para.includes(s) ? SI : '<span class="oculto">No</span>'}</td>`).join('')}<td class="larga">${e(p.internet ?? 'Consulta su documentación')}</td></tr>`).join('')}</tbody></table></div>
  </section>
  <section class="comun" aria-labelledby="h-comun"><h2 id="h-comun">${e(t.comun.titulo)}</h2><div class="tres">${bloques(t, proyectos)}</div></section>
</main>
<footer><p><strong>${e(t.aviso.titulo)}</strong> ${e(t.aviso.texto)}</p><p><a href="${GITHUB}" ${nuevaPestana}>${GITHUB.slice(8)}</a></p></footer>`,
  });
};
