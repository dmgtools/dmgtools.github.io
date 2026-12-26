// Genera la web en publico/: lee los repositorios públicos de dmgtools en GitHub y les añade lo que haya en proyectos/.
// Uso: node construir.mjs            → con los datos guardados en datos/github.json (sin conexión)
//      node construir.mjs --github   → los pide antes a GitHub y actualiza datos/github.json
import { cp, mkdir, readFile, rm, writeFile } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { leerGitHub } from './github.mjs';
import { prepararProyecto } from './proyecto.mjs';
import { pagina, estilosDeProyectos } from './plantilla.mjs';

const RAIZ = fileURLToPath(new URL('.', import.meta.url));
const DATOS = join(RAIZ, 'datos');
const SALIDA = join(RAIZ, 'publico');

const leerSiExiste = async (ruta) => (existsSync(ruta) ? readFile(ruta, 'utf8') : '');

export async function construir({ github = false, salida = SALIDA, datos } = {}) {
  if (github) await leerGitHub(DATOS);
  const repos = datos ?? JSON.parse(await readFile(join(DATOS, 'github.json'), 'utf8'));

  const proyectos = [];
  for (const repo of repos) {
    const carpeta = join(RAIZ, 'proyectos', repo.nombre);
    const ficha = JSON.parse((await leerSiExiste(join(carpeta, 'ficha.json'))) || '{}');
    if (ficha.oculto) continue;
    proyectos.push(prepararProyecto(repo, ficha, await leerSiExiste(join(carpeta, 'demo.html'))));
  }
  // Primero los que tienen orden propio; después, los nuevos, del más reciente al más antiguo
  proyectos.sort((a, b) => a.orden - b.orden || b.creado.localeCompare(a.creado));

  await rm(salida, { recursive: true, force: true });
  await mkdir(salida, { recursive: true });
  await cp(join(RAIZ, 'web'), salida, { recursive: true });
  await cp(join(DATOS, 'iconos'), join(salida, 'iconos'), { recursive: true });

  // El CSS y el JavaScript de cada demostración se añaden a los generales
  let css = await readFile(join(RAIZ, 'web', 'estilos.css'), 'utf8');
  let js = await readFile(join(RAIZ, 'web', 'web.js'), 'utf8');
  for (const p of proyectos) {
    const carpeta = join(RAIZ, 'proyectos', p.id);
    css += await leerSiExiste(join(carpeta, 'demo.css'));
    js += await leerSiExiste(join(carpeta, 'demo.js'));
  }
  await writeFile(join(salida, 'estilos.css'), css + estilosDeProyectos(proyectos));
  await writeFile(join(salida, 'web.js'), js);
  await writeFile(join(salida, 'index.html'), pagina(proyectos));
  await writeFile(join(salida, '.nojekyll'), '');
  return proyectos;
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const proyectos = await construir({ github: process.argv.includes('--github') });
  console.log(`Web creada en publico/ con ${proyectos.length} proyectos: ${proyectos.map((p) => p.nombre).join(', ')}`);
  // Aviso útil al revisar el registro: qué repositorios salen solo con lo que dice GitHub
  const sinFicha = proyectos.filter((p) => p.automatico).map((p) => p.id);
  if (sinFicha.length) console.log(`Sin ficha propia (cajón automático): ${sinFicha.join(', ')}`);
}
