// Une lo que dice GitHub de un repositorio con su ficha de proyectos/<repositorio>/ (si la tiene).
import { ORGANIZACION } from './github.mjs';

const SISTEMAS = ['Windows', 'macOS', 'Linux', 'Android'];
// Fondo del hueco de espuma para los proyectos sin ficha
const COLORES = ['#f2b41f', '#4c8dff', '#2fae9b', '#f0713d', '#8a63e6', '#e8505f'];

const TIPOS = [
  [/\.(minisig|sig|asc|sha256|txt|md|json|ya?ml|blockmap)$/i, null],
  [/\.apk$/i, 'Android', 'APK'],
  [/\.msi$/i, 'Windows', 'Instalador'],
  [/\.exe$/i, 'Windows', 'Instalador'],
  [/(win|windows).*\.zip$/i, 'Windows', 'Portable'],
  [/\.(dmg|pkg)$/i, 'macOS', 'Instalador'],
  [/(mac|darwin).*\.(zip|tar\.gz)$/i, 'macOS', 'Comprimido'],
  [/\.deb$/i, 'Linux', '.deb'],
  [/\.rpm$/i, 'Linux', '.rpm'],
  [/\.AppImage$/i, 'Linux', 'AppImage'],
  [/linux.*\.(tar\.gz|tar\.xz|zip)$/i, 'Linux', '.tar.gz'],
];
const PARA_QUIEN = { '.deb': 'Ubuntu, Debian, Mint', '.rpm': 'Fedora, openSUSE', AppImage: 'Cualquier Linux', '.tar.gz': 'Sin instalar', Portable: 'Sin instalar', APK: 'Móvil y tableta' };

const TINTA = '#16181b';
const luz = (hex) => {
  const [r, g, b] = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255).map((c) => (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};
export const contraste = (a, b) => (Math.max(luz(a), luz(b)) + 0.05) / (Math.min(luz(a), luz(b)) + 0.05);

/** Aclara el color hasta que el texto oscuro se lea bien encima (al menos 6:1). */
export function colorDeEspuma(hex) {
  let c = hex;
  while (contraste(c, TINTA) < 6) c = '#' + [1, 3, 5].map((i) => Math.round(parseInt(c.slice(i, i + 2), 16) * 0.92 + 255 * 0.08).toString(16).padStart(2, '0')).join('');
  return c;
}

/** Solo se enlaza a direcciones https; lo demás se descarta. */
export function enlaceSeguro(texto) {
  try {
    const u = new URL(texto);
    return u.protocol === 'https:' ? u.href : null;
  } catch {
    return null;
  }
}

export function clasificarDescargas(archivos = []) {
  const porSistema = new Map();
  for (const a of archivos) {
    const tipo = TIPOS.find(([patron]) => patron.test(a.nombre));
    const enlace = enlaceSeguro(a.enlace);
    if (!tipo?.[1] || !enlace) continue;
    const [, sistema, nombre] = tipo;
    if (!porSistema.has(sistema)) porSistema.set(sistema, []);
    porSistema.get(sistema).push({ nombre, enlace, detalle: PARA_QUIEN[nombre] ?? 'Lo más sencillo', megas: Math.max(1, Math.round(a.bytes / 1048576)) });
  }
  const orden = ['Instalador', 'Portable', 'Comprimido', 'APK', '.deb', '.rpm', 'AppImage', '.tar.gz'];
  return SISTEMAS.filter((s) => porSistema.has(s)).map((sistema) => ({
    sistema,
    archivos: porSistema.get(sistema).sort((a, b) => orden.indexOf(a.nombre) - orden.indexOf(b.nombre)),
  }));
}

/** «mi-app-nueva» → «Mi app nueva» */
export const nombreLegible = (repo) => {
  const t = repo.replace(/[-_.]+/g, ' ').trim();
  return t.charAt(0).toUpperCase() + t.slice(1);
};

/** Los textos propios de una opción mandan sobre los de la ficha. */
export function prepararProyecto(repo, ficha = {}, demo = '', textos = {}) {
  const automatico = Object.keys(ficha).length === 0;
  ficha = { ...ficha, ...textos };
  const descargas = clasificarDescargas(repo.version?.archivos);
  const web = enlaceSeguro(repo.web);
  const enNavegador = Boolean(web && /\.github\.io\//.test(web)) || ficha.navegador === true;
  const para = ficha.para ?? [...descargas.map((d) => d.sistema), ...(enNavegador ? ['Navegador'] : [])];
  const suma = [...repo.nombre].reduce((n, c) => n + c.charCodeAt(0), 0);
  return {
    id: repo.nombre,
    automatico,
    nombre: ficha.nombre ?? nombreLegible(repo.nombre),
    corto: ficha.corto ?? ficha.nombre ?? nombreLegible(repo.nombre),
    resumen: ficha.resumen ?? repo.descripcion,
    hechos: ficha.hechos ?? [],
    tareas: ficha.tareas ?? [],
    probar: ficha.probar ?? null,
    instalar: ficha.instalar ?? null,
    internet: ficha.internet ?? null,
    sinInternet: ficha.sinInternet === true,
    color: colorDeEspuma(/^#[0-9a-f]{6}$/i.test(ficha.color ?? '') ? ficha.color : COLORES[suma % COLORES.length]),
    orden: ficha.orden ?? 1000,
    busqueda: [repo.nombre, repo.descripcion, ...repo.temas, repo.lenguaje].filter(Boolean).join(' '),
    creado: repo.creado,
    icono: repo.icono,
    lenguaje: repo.lenguaje,
    licencia: repo.licencia,
    codigo: `https://github.com/${ORGANIZACION}/${repo.nombre}`,
    version: repo.version && { numero: repo.version.etiqueta.replace(/^v/, ''), fecha: repo.version.fecha },
    descargas,
    para,
    notas: ficha.notas ?? {},
    web,
    enNavegador,
    demo,
  };
}
