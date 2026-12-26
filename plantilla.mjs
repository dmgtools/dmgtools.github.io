// El HTML de la web. Todo texto que viene de fuera pasa por e(), que lo escapa.
import { ORGANIZACION } from './github.mjs';

export const e = (t) => String(t ?? '').replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
const DIRECCION = `https://${ORGANIZACION}.github.io/`;
const fecha = (iso) => new Intl.DateTimeFormat('es-ES', { dateStyle: 'long', timeZone: 'Europe/Madrid' }).format(new Date(iso));
const lista = (xs) => new Intl.ListFormat('es', { type: 'conjunction' }).format(xs);
const nuevaPestana = 'target="_blank" rel="noopener noreferrer"';
const MAXIMO_EN_EL_CARRO = 9;

/** En el carro caben nueve cajones: si hay más proyectos, van los nueve publicados más tarde, en su orden de siempre. */
export function enElCarro(proyectos) {
  const recientes = new Set([...proyectos].sort((a, b) => b.creado.localeCompare(a.creado)).slice(0, MAXIMO_EN_EL_CARRO));
  return proyectos.filter((p) => recientes.has(p));
}

const icono = (p, lado, clase = '') =>
  p.icono
    ? `<img class="${clase}" src="iconos/${encodeURIComponent(p.id)}.svg" alt="" width="${lado}" height="${lado}">`
    : `<span class="letra ${clase}" aria-hidden="true">${e(p.nombre.charAt(0))}</span>`;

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

const descargas = (p) =>
  p.descargas
    .map(
      (d) => `<div class="sistema" data-sistema="${e(d.sistema)}"><h4>${e(d.sistema)}</h4><ul>${d.archivos
        .map((a) => `<li><a class="boton" href="${e(a.enlace)}"><span class="oculto">Descargar ${e(p.nombre)} para ${e(d.sistema)}: </span><strong>${e(a.nombre)}</strong> <small>${e(a.detalle)}, ${a.megas}&nbsp;MB</small></a></li>`)
        .join('')}</ul></div>`,
    )
    .join('');

const demoGeneral = (p) => `<div class="hueco-icono">${icono(p, 220)}</div>`;

const cajon = (p, i) => `
<article class="herramienta p${i}${i % 2 ? ' inversa' : ''}" id="${e(p.id)}" aria-labelledby="t-${e(p.id)}" tabindex="-1">
  <div class="interior">
    <div class="hueco">${p.demo ? `<p class="pista" id="pista-${e(p.id)}">${e(p.probar ?? '')}</p><div class="demo demo-${e(p.id)}">${p.demo}</div>` : demoGeneral(p)}</div>
    <div class="ficha">
      <h3 id="t-${e(p.id)}">${icono(p, 56)}<span>${e(p.nombre)}</span></h3>
      <p class="resumen">${e(p.resumen)}</p>
      ${p.hechos.length ? `<ul class="hechos">${p.hechos.map((h) => `<li>${e(h)}</li>`).join('')}</ul>` : ''}
      ${p.instalar ? `<div class="orden"><code>${e(p.instalar)}</code><button type="button" class="copiar" data-copia="${e(p.instalar)}">Copiar</button></div>` : ''}
      ${p.web ? `<p class="acciones"><a class="boton abrir" href="${e(p.web)}" ${nuevaPestana}><strong>Abrir ${e(p.nombre)}</strong> <small>En otra pestaña, sin instalar nada</small></a></p>` : ''}
      ${p.descargas.length ? `<div class="descargas">${descargas(p)}</div>` : ''}
    </div>
  </div>
  <div class="labio"><span class="tirador" aria-hidden="true"></span>
    <p>${p.version ? `Versión ${e(p.version.numero)}, del ${fecha(p.version.fecha)}` : `Publicado el ${fecha(p.creado)}`}</p>
    <a href="${e(p.codigo)}" ${nuevaPestana}>Código y documentación<span class="oculto"> de ${e(p.nombre)}</span></a></div>
</article>`;

const tabla = (proyectos) => {
  const columnas = ['Windows', 'macOS', 'Linux', 'Android', 'Navegador'].filter((s) => proyectos.some((p) => p.para.includes(s)));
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

export function pagina(proyectos) {
  const todosMit = proyectos.every((p) => p.licencia === 'MIT');
  const descripcion = 'Programas gratuitos y de código abierto que resuelven tareas concretas: editar un PDF, pasarlo a libro electrónico, sacar el texto de una foto, encontrar subtítulos o elegir qué ver.';
  return `<!DOCTYPE html>
<html lang="es">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>dmgtools: una herramienta para cada cosa</title>
<meta http-equiv="Content-Security-Policy" content="default-src 'none'; script-src 'self'; style-src 'self'; img-src 'self'; font-src 'self'; base-uri 'none'; form-action 'none'">
<meta name="description" content="${descripcion}">
<meta name="referrer" content="strict-origin-when-cross-origin">
<meta name="theme-color" content="#bf1529">
<link rel="canonical" href="${DIRECCION}">
<meta property="og:type" content="website"><meta property="og:locale" content="es_ES">
<meta property="og:title" content="dmgtools: una herramienta para cada cosa"><meta property="og:description" content="${descripcion}">
<meta property="og:url" content="${DIRECCION}"><meta property="og:image" content="${DIRECCION}portada.png">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="icono.svg" type="image/svg+xml">
<link rel="preload" href="fuentes/archivo.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="estilos.css">
<script src="web.js" defer></script>
</head>
<body>
<a class="saltar" href="#herramientas">Saltar a los proyectos</a>
${dibujos}
<header class="portada">
  <div class="barra"><a class="marca" href="./">dmgtools</a>
    <nav aria-label="Secciones"><a href="#herramientas">Proyectos</a><a href="#sistemas">Dónde funcionan</a><a href="https://github.com/${ORGANIZACION}" ${nuevaPestana}>GitHub</a></nav></div>
  <div class="entrada">
    <div class="intro">
      <h1>Una herramienta para cada cosa</h1>
      <p class="lema">Programas gratuitos y de código abierto que resuelven una tarea concreta. Elige un cajón y prueba cada uno en esta misma página.</p>
      <div class="buscador">
        <label for="buscar">¿Qué necesitas hacer?</label>
        <input id="buscar" type="search" placeholder="Escribe: foto, subtítulos, PDF…" autocomplete="off" spellcheck="false">
        <ul class="tareas">${tareas(proyectos).join('')}</ul>
        <p class="nada" hidden>Ningún proyecto hace eso todavía. <a href="https://github.com/${ORGANIZACION}" ${nuevaPestana}>Mira lo que hay en GitHub</a>.</p>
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
    <h2 id="h-sistemas">Dónde funciona cada uno</h2>
    ${tabla(proyectos)}
  </section>
  <section class="comun" aria-labelledby="h-comun">
    <h2 id="h-comun">Lo que tienen en común</h2>
    <div class="tres">
      <div><h3>Tus documentos no se suben</h3><p>Los PDF, las fotos y los escaneados se leen en tu propio equipo. No hay cuentas que crear para usarlos, ni anuncios.</p></div>
      <div><h3>El código está a la vista</h3><p>${todosMit ? 'Todos tienen licencia MIT: puedes' : 'Puedes'} leerlos, copiarlos y cambiarlos. Si algo falla o tienes una idea, abre un aviso en su repositorio.</p></div>
      <div><h3>La descarga se puede comprobar</h3><p>Cada versión de las apps publica su suma SHA-256, para saber que el archivo es el original. Su documentación explica cómo.</p></div>
    </div>
  </section>
</main>
<footer>
  <p><strong>Úsalos bajo tu propia responsabilidad.</strong> Se ofrecen «tal cual», sin garantías de ningún tipo. En la medida en que lo permita la ley, el autor no responde de los daños ni de las pérdidas de datos que puedan causar.</p>
  <p><a href="https://github.com/${ORGANIZACION}" ${nuevaPestana}>github.com/${ORGANIZACION}</a></p>
</footer>
</body>
</html>
`;
}
