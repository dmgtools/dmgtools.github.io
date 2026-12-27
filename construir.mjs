// Genera la web: lee los repositorios públicos de dmgtools, les añade su ficha y los pinta con la opción elegida.
// Uso: node construir.mjs            → la opción de activa.json en publico/, con los datos guardados (sin conexión)
//      node construir.mjs --github   → igual, pero antes pide los datos a GitHub
//      node construir.mjs --probador → todas las opciones con todos los textos en probador/, para compararlas
import { cp, mkdir, readFile, readdir, rm, writeFile } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { leerGitHub } from './github.mjs';
import { prepararProyecto } from './proyecto.mjs';

const RAIZ = fileURLToPath(new URL('.', import.meta.url));
const DATOS = join(RAIZ, 'datos');
const OPCIONES = join(RAIZ, 'opciones');

const leerSiExiste = async (ruta) => (existsSync(ruta) ? readFile(ruta, 'utf8') : '');
const leerJson = async (ruta) => JSON.parse(await readFile(ruta, 'utf8'));

/** Los textos de los diseños que no traen los suyos (5 a 8). */
export const TEXTOS_POR_DEFECTO = 4;

/** [{ numero: 1, nombre: 'carro', carpeta, textos }, …]. Sin textos.json, textos es null. */
export async function opciones() {
  const carpetas = (await readdir(OPCIONES)).filter((c) => /^\d+-/.test(c)).sort((a, b) => parseInt(a) - parseInt(b));
  return Promise.all(
    carpetas.map(async (c) => ({ numero: parseInt(c), nombre: c.replace(/^\d+-/, ''), carpeta: join(OPCIONES, c), textos: JSON.parse((await leerSiExiste(join(OPCIONES, c, 'textos.json'))) || 'null') })),
  );
}

async function leerProyectos(datos, textos) {
  const repos = datos ?? (await leerJson(join(DATOS, 'github.json')));
  const proyectos = [];
  for (const repo of repos) {
    const carpeta = join(RAIZ, 'proyectos', repo.nombre);
    const ficha = JSON.parse((await leerSiExiste(join(carpeta, 'ficha.json'))) || '{}');
    if (ficha.oculto) continue;
    proyectos.push(prepararProyecto(repo, ficha, await leerSiExiste(join(carpeta, 'demo.html')), textos.fichas?.[repo.nombre]));
  }
  // Primero los que tienen orden propio; después, los nuevos, del más reciente al más antiguo
  return proyectos.sort((a, b) => a.orden - b.orden || b.creado.localeCompare(a.creado));
}

const MODOS = { claro: 'light', oscuro: 'dark' };

/** El juego de textos con el que se enseña un diseño. */
export const textosDe = (opcion) => (opcion.textos ? opcion.numero : TEXTOS_POR_DEFECTO);

const elegir = (todas, numero, que) => {
  const opcion = todas.find((o) => o.numero === numero);
  if (!opcion) throw new Error(`activa.json pide ${que} ${numero}, y solo hay: ${todas.map((o) => o.numero).join(', ')}`);
  return opcion;
};

export async function construir({ github = false, salida = join(RAIZ, 'publico'), datos, activa } = {}) {
  if (github) await leerGitHub(DATOS);
  const { diseno, textos, modo, paginas } = activa ?? (await leerJson(join(RAIZ, 'activa.json')));
  if (modo !== undefined && !Object.hasOwn(MODOS, modo)) throw new Error(`activa.json pide el modo «${modo}», y solo hay: ${Object.keys(MODOS).join(', ')}`);
  const todas = await opciones();
  const conTextos = todas.filter((o) => o.textos);
  const opcion = elegir(todas, diseno, 'el diseño');
  const plantilla = await import(pathToFileURL(join(opcion.carpeta, 'plantilla.mjs')));
  const proyectos = await leerProyectos(datos, elegir(conTextos, textos, 'los textos').textos);

  await rm(salida, { recursive: true, force: true });
  await mkdir(salida, { recursive: true });
  for (const [de, a] of [[join(opcion.carpeta, 'fuentes'), 'fuentes'], [join(opcion.carpeta, 'portada.png'), 'portada.png'], [join(RAIZ, 'comun', 'icono.svg'), 'icono.svg'], [join(DATOS, 'iconos'), 'iconos']])
    if (existsSync(de)) await cp(de, join(salida, a), { recursive: true });

  let css = (plantilla.usaBase ? await readFile(join(RAIZ, 'comun', 'base.css'), 'utf8') : '') + (plantilla.usaEstudio ? await readFile(join(RAIZ, 'comun', 'estudio.css'), 'utf8') : '') + (await readFile(join(opcion.carpeta, 'estilos.css'), 'utf8'));
  let js = (await readFile(join(RAIZ, 'comun', 'base.js'), 'utf8')) + (plantilla.usaEstudio ? await readFile(join(RAIZ, 'comun', 'estudio.js'), 'utf8') : '') + (await readFile(join(opcion.carpeta, 'web.js'), 'utf8'));
  // El CSS y el JavaScript de cada demostración, si la opción las usa
  if (plantilla.usaDemos)
    for (const p of proyectos) {
      css += await leerSiExiste(join(RAIZ, 'proyectos', p.id, 'demo.css'));
      js += await leerSiExiste(join(RAIZ, 'proyectos', p.id, 'demo.js'));
    }
  // Con un modo de entrada fijado, la web no sigue al sistema y lleva un botón para cambiarlo
  if (modo && !plantilla.soloClaro) {
    css += `${await readFile(join(RAIZ, 'comun', 'modo.css'), 'utf8')}:root{color-scheme:${MODOS[modo]}}\n`;
    js += await readFile(join(RAIZ, 'comun', 'modo.js'), 'utf8');
  }
  await writeFile(join(salida, 'estilos.css'), css + plantilla.estilosDeProyectos(proyectos));
  // El probador elige entre claro y oscuro sin tocar el sistema
  if (paginas) js += await readFile(join(RAIZ, 'comun', 'probador-marco.js'), 'utf8');
  await writeFile(join(salida, 'web.js'), js);
  await writeFile(join(salida, 'index.html'), plantilla.pagina(proyectos, elegir(conTextos, textos, 'los textos').textos));
  // Para el probador: el mismo diseño con los textos de cada opción
  for (const t of paginas ?? []) await writeFile(join(salida, `textos-${t}.html`), plantilla.pagina(await leerProyectos(datos, elegir(conTextos, t, 'los textos').textos), elegir(conTextos, t, 'los textos').textos));
  await writeFile(join(salida, '.nojekyll'), '');
  return proyectos;
}

export async function construirProbador(salida = join(RAIZ, 'probador')) {
  const todas = await opciones();
  const { pagina } = await import('./comun/probador.mjs');
  for (const o of todas) o.diseno = (await import(pathToFileURL(join(o.carpeta, 'plantilla.mjs')))).nombre;
  await rm(salida, { recursive: true, force: true });
  await mkdir(salida, { recursive: true });
  for (const o of todas) await construir({ salida: join(salida, String(o.numero)), activa: { diseno: o.numero, textos: textosDe(o), paginas: todas.filter((t) => t.textos).map((t) => t.numero) } });
  // Y la web tal como se publica, para probarla
  await construir({ salida: join(salida, 'activa') });
  await writeFile(join(salida, 'index.html'), pagina(todas, await leerJson(join(RAIZ, 'activa.json'))));
  for (const f of ['probador.css', 'probador.js', 'icono.svg']) await cp(join(RAIZ, 'comun', f), join(salida, f));
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  if (process.argv.includes('--probador')) {
    await construirProbador();
    console.log('Todas las opciones, en probador/');
  } else {
    const proyectos = await construir({ github: process.argv.includes('--github') });
    console.log(`Web creada en publico/ con ${proyectos.length} proyectos: ${proyectos.map((p) => p.nombre).join(', ')}`);
    // Aviso útil al revisar el registro: qué repositorios salen solo con lo que dice GitHub
    const sinFicha = proyectos.filter((p) => p.automatico).map((p) => p.id);
    if (sinFicha.length) console.log(`Sin ficha propia (cajón automático): ${sinFicha.join(', ')}`);
  }
}
