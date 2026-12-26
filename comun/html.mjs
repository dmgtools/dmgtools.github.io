// Piezas de HTML que usan todas las opciones. Todo texto que viene de fuera pasa por e(), que lo escapa.
import { ORGANIZACION } from '../github.mjs';

export { ORGANIZACION };
export const e = (t) => String(t ?? '').replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
export const DIRECCION = `https://${ORGANIZACION}.github.io/`;
export const GITHUB = `https://github.com/${ORGANIZACION}`;
export const fecha = (iso) => new Intl.DateTimeFormat('es-ES', { dateStyle: 'long', timeZone: 'Europe/Madrid' }).format(new Date(iso));
export const nuevaPestana = 'target="_blank" rel="noopener noreferrer"';
export const COLUMNAS = ['Windows', 'macOS', 'Linux', 'Android', 'Navegador'];

export const icono = (p, lado, clase = '') =>
  p.icono
    ? `<img class="${clase}" src="iconos/${encodeURIComponent(p.id)}.svg" alt="" width="${lado}" height="${lado}">`
    : `<span class="letra ${clase}" aria-hidden="true">${e(p.nombre.charAt(0))}</span>`;

export const version = (p) => (p.version ? `Versión ${e(p.version.numero)}, del ${fecha(p.version.fecha)}` : `Publicado el ${fecha(p.creado)}`);
export const hechos = (p) => (p.hechos.length ? `<ul class="hechos">${p.hechos.map((h) => `<li>${e(h)}</li>`).join('')}</ul>` : '');
export const palabras = (p, tarea = '') => e(`${tarea} ${p.tareas.join(' ')} ${p.nombre} ${p.resumen} ${p.busqueda}`);

const descargas = (p, h) =>
  p.descargas
    .map(
      (d) => `<div class="sistema" data-sistema="${e(d.sistema)}"><${h}>${e(d.sistema)}</${h}><ul>${d.archivos
        .map((a) => `<li><a class="boton" href="${e(a.enlace)}"><span class="oculto">Descargar ${e(p.nombre)} para ${e(d.sistema)}: </span><strong>${e(a.nombre)}</strong> <small>${e(a.detalle)}, ${a.megas}&nbsp;MB</small></a></li>`)
        .join('')}</ul></div>`,
    )
    .join('');

/** Lo que se puede hacer con un proyecto: copiar su orden, abrirlo o descargarlo. */
export const acciones = (p, encabezado = 'h4') => `
      ${p.instalar ? `<div class="orden"><code>${e(p.instalar)}</code><button type="button" class="copiar" data-copia="${e(p.instalar)}">Copiar</button></div>` : ''}
      ${p.web ? `<p class="acciones"><a class="boton abrir" href="${e(p.web)}" ${nuevaPestana}><strong>Abrir ${e(p.nombre)}</strong> <small>En otra pestaña, sin instalar nada</small></a></p>` : ''}
      ${p.descargas.length ? `<div class="descargas">${descargas(p, encabezado)}</div>` : ''}`;

export const enlaceCodigo = (p, texto = 'Código y documentación') => `<a href="${e(p.codigo)}" ${nuevaPestana}>${texto}<span class="oculto"> de ${e(p.nombre)}</span></a>`;

/** Los tres bloques de «en común». El de la licencia cambia si algún proyecto no es MIT. */
export const bloques = (textos, proyectos) => {
  const mit = proyectos.every((p) => p.licencia === 'MIT');
  return textos.comun.bloques.map((b) => `<div><h3>${e(b.titulo)}</h3><p>${e(mit ? b.texto : (b.textoSinMit ?? b.texto))}</p></div>`).join('');
};

export const documento = ({ textos, color, fuentes, cuerpo }) => `<!DOCTYPE html>
<html lang="es">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${e(textos.titulo)}</title>
<meta http-equiv="Content-Security-Policy" content="default-src 'none'; script-src 'self'; style-src 'self'; img-src 'self'; font-src 'self'; base-uri 'none'; form-action 'none'">
<meta name="description" content="${e(textos.descripcion)}">
<meta name="referrer" content="strict-origin-when-cross-origin">
<meta name="theme-color" content="${color}">
<link rel="canonical" href="${DIRECCION}">
<meta property="og:type" content="website"><meta property="og:locale" content="es_ES">
<meta property="og:title" content="${e(textos.titulo)}"><meta property="og:description" content="${e(textos.descripcion)}">
<meta property="og:url" content="${DIRECCION}"><meta property="og:image" content="${DIRECCION}portada.png">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="icono.svg" type="image/svg+xml">
${fuentes.map((f) => `<link rel="preload" href="fuentes/${f}.woff2" as="font" type="font/woff2" crossorigin>`).join('\n')}
<link rel="stylesheet" href="estilos.css">
<script src="web.js" defer></script>
</head>
<body>
${cuerpo}
</body>
</html>
`;
