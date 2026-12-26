// Lee de la API de GitHub los repositorios públicos de la organización y guarda lo necesario en datos/.
import { mkdir, readdir, readFile, rm, writeFile } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { join } from 'node:path';

export const ORGANIZACION = 'dmgtools';
const NO_SON_PROYECTOS = new Set(['.github', `${ORGANIZACION}.github.io`]);
const TAMANO_MAXIMO_ICONO = 200_000;

async function pedir(ruta, { tipo = 'application/vnd.github+json', opcional = false } = {}) {
  const token = process.env.GITHUB_TOKEN;
  const respuesta = await fetch(`https://api.github.com/${ruta}`, {
    headers: {
      Accept: tipo,
      'User-Agent': 'web-dmgtools',
      'X-GitHub-Api-Version': '2022-11-28',
      ...(token && { Authorization: `Bearer ${token}` }),
    },
    signal: AbortSignal.timeout(30_000),
  });
  if (opcional && respuesta.status === 404) return null;
  if (!respuesta.ok) throw new Error(`GitHub ha respondido ${respuesta.status} a ${ruta}`);
  return tipo.endsWith('json') ? respuesta.json() : respuesta.text();
}

/** De todos los SVG del repositorio, el que más parece su icono principal. */
export function elegirIcono(rutas) {
  const candidatos = rutas.filter((r) => /\.svg$/i.test(r) && /(^|\/)(icon|icono|logo|favicon)[^/]*(\/|\.svg$)/i.test(r));
  const nota = (r) =>
    (/(^|\/)(icon|icono|logo)\.svg$/i.test(r) ? 0 : 10) + (/peque|small|mask|mono/i.test(r) ? 5 : 0) + r.split('/').length;
  return candidatos.sort((a, b) => nota(a) - nota(b) || a.localeCompare(b))[0] ?? null;
}

async function leerIcono(repo, carpeta, preferido) {
  let ruta = preferido;
  if (!ruta) {
    const arbol = await pedir(`repos/${ORGANIZACION}/${repo}/git/trees/HEAD?recursive=1`, { opcional: true });
    ruta = elegirIcono((arbol?.tree ?? []).filter((x) => x.type === 'blob').map((x) => x.path));
  }
  if (!ruta) return false;
  const svg = await pedir(`repos/${ORGANIZACION}/${repo}/contents/${ruta.split('/').map(encodeURIComponent).join('/')}`, {
    tipo: 'application/vnd.github.raw',
    opcional: true,
  });
  if (!svg || !svg.includes('<svg') || svg.length > TAMANO_MAXIMO_ICONO) return false;
  await writeFile(join(carpeta, `${repo}.svg`), svg);
  return true;
}

export async function leerGitHub(carpetaDatos) {
  const lista = await pedir(`orgs/${ORGANIZACION}/repos?type=public&per_page=100`);
  const proyectos = lista.filter(
    (r) => !r.private && !r.fork && !r.archived && !NO_SON_PROYECTOS.has(r.name) && !(r.topics ?? []).includes('no-mostrar'),
  );
  if (!proyectos.length) throw new Error('GitHub no ha devuelto ningún proyecto: no se cambia la web');

  const iconos = join(carpetaDatos, 'iconos');
  await mkdir(iconos, { recursive: true });

  const resultado = await Promise.all(
    proyectos.map(async (r) => {
      const ficha = new URL(`./proyectos/${r.name}/ficha.json`, import.meta.url);
      const preferido = existsSync(ficha) ? JSON.parse(await readFile(ficha, 'utf8')).icono : null;
      const [version, icono] = await Promise.all([
        pedir(`repos/${ORGANIZACION}/${r.name}/releases/latest`, { opcional: true }),
        leerIcono(r.name, iconos, preferido),
      ]);
      return {
        nombre: r.name,
        descripcion: r.description ?? '',
        web: r.homepage || null,
        temas: r.topics ?? [],
        lenguaje: r.language,
        licencia: r.license?.spdx_id ?? null,
        creado: r.created_at,
        icono,
        version: version && {
          etiqueta: version.tag_name,
          fecha: version.published_at,
          archivos: version.assets.map((a) => ({ nombre: a.name, bytes: a.size, enlace: a.browser_download_url })),
        },
      };
    }),
  );
  resultado.sort((a, b) => a.nombre.localeCompare(b.nombre));

  const vigentes = new Set(resultado.filter((r) => r.icono).map((r) => `${r.nombre}.svg`));
  for (const archivo of await readdir(iconos)) if (!vigentes.has(archivo)) await rm(join(iconos, archivo));
  await writeFile(join(carpetaDatos, 'github.json'), JSON.stringify(resultado, null, 2) + '\n');
}
