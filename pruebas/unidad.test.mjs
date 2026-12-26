import test from 'node:test';
import assert from 'node:assert/strict';
import { mkdtemp, readFile, readdir, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { construir, opciones } from '../construir.mjs';
import { elegirIcono, leerGitHub } from '../github.mjs';
import { enElCarro } from '../opciones/1-carro/plantilla.mjs';
import { clasificarDescargas, colorDeEspuma, contraste, enlaceSeguro, nombreLegible } from '../proyecto.mjs';
import { nuevo } from './ejemplos.mjs';

const guardados = JSON.parse(await readFile(new URL('../datos/github.json', import.meta.url), 'utf8'));

async function web(t, activa, datos = guardados) {
  const salida = await mkdtemp(join(tmpdir(), 'dmgtools-'));
  t.after(() => rm(salida, { recursive: true, force: true }));
  const proyectos = await construir({ salida, datos, activa });
  return { proyectos, salida, html: await readFile(join(salida, 'index.html'), 'utf8'), css: await readFile(join(salida, 'estilos.css'), 'utf8') };
}
const todas = await opciones();

for (const { numero: diseno, nombre } of todas) {
  const activa = { diseno, textos: diseno };

  test(`${nombre}: un repositorio nuevo sin ficha sale solo, al final, con sus descargas`, async (t) => {
    const { proyectos, html } = await web(t, activa, [nuevo(), ...guardados]);
    assert.equal(proyectos.at(-1).id, 'mi-app-nueva');
    assert.match(html, /<article class="[^>]*id="mi-app-nueva"/);
    assert.match(html, /Mi app nueva/);
    assert.match(html, /0\.1\.0/);
    assert.match(html, /2 de marzo de 2027/);
    assert.match(html, /a\.exe/);
    assert.doesNotMatch(html, /SHA256SUMS\.txt"/);
  });

  test(`${nombre}: un repositorio sin versiones, sin descripción y sin licencia no rompe la web`, async (t) => {
    const { html } = await web(t, activa, [nuevo({ version: null, descripcion: '', licencia: null, lenguaje: null, temas: [] })]);
    assert.match(html, /1 de marzo de 2027/);
    assert.doesNotMatch(html, /undefined|\bnull\b|NaN/);
    assert.doesNotMatch(html, /todos (los casos|tienen licencia)|MIT en todos/i);
  });

  test(`${nombre}: el texto que viene de GitHub se escapa`, async (t) => {
    const { html } = await web(t, activa, [nuevo({ descripcion: '<script>alert(1)</script>"><img src=x onerror=alert(1)>', web: 'javascript:alert(1)' })]);
    assert.doesNotMatch(html, /<script>alert|<img src=x|javascript:/);
  });

  test(`${nombre}: con los textos de cualquier opción, cumple la política de seguridad y no le falta nada`, async (t) => {
    for (const { numero: textos } of todas) {
      const { html, css, salida } = await web(t, { diseno, textos });
      assert.match(html, /default-src 'none'/);
      assert.doesNotMatch(html, /\sstyle=|\son[a-z]+=|<style/);
      assert.equal(html.match(/<script/g).length, 1);
      assert.doesNotMatch(html, /undefined|NaN|\[object/);
      const pedidos = [...html.matchAll(/(?:src|href)="(?!https:|#|\.\/)([^"]+)"/g), ...css.matchAll(/url\(([^)]+)\)/g)].map((m) => m[1]);
      const hay = new Set((await readdir(salida, { recursive: true })).map((f) => f.replaceAll('\\', '/')));
      for (const f of new Set([...pedidos, 'portada.png'])) assert.ok(hay.has(f), `falta ${f}`);
      const ids = [...html.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]);
      assert.equal(new Set(ids).size, ids.length, 'hay identificadores repetidos');
    }
  });
}

test('todos los textos tienen las mismas piezas, para poder combinarlos', async () => {
  const piezas = ({ fichas, ...o }) => JSON.stringify(Object.keys(o).sort()) + o.comun.bloques.length;
  for (const { textos } of todas) assert.equal(piezas(textos), piezas(todas[0].textos));
  const conFicha = (await readdir(new URL('../proyectos/', import.meta.url))).sort();
  for (const { textos } of todas.slice(1)) assert.deepEqual(Object.keys(textos.fichas).sort(), conFicha);
});

test('activa.json pide una opción que existe', async () => {
  const { diseno, textos } = JSON.parse(await readFile(new URL('../activa.json', import.meta.url), 'utf8'));
  for (const n of [diseno, textos]) assert.ok(todas.some((o) => o.numero === n), String(n));
});

test('el modo de entrada se aplica en los diseños que tienen modo oscuro, y uno desconocido se rechaza', async (t) => {
  for (const { numero: diseno } of todas) {
    const { css } = await web(t, { diseno, textos: diseno, modo: 'oscuro' });
    assert.equal(css.includes(':root{color-scheme:dark}'), diseno !== 2);
    assert.doesNotMatch((await web(t, { diseno, textos: diseno })).css, /cambiar-modo\{min/);
  }
  await assert.rejects(web(t, { diseno: 1, textos: 1, modo: 'gris' }), /gris/);
});

test('con más de nueve proyectos, los más recientes están en el carro', () => {
  const muchos = Array.from({ length: 12 }, (_, i) => ({ id: i, creado: `2027-01-${String(i + 1).padStart(2, '0')}` }));
  assert.deepEqual(enElCarro(muchos).map((p) => p.id), [3, 4, 5, 6, 7, 8, 9, 10, 11]);
});

test('las descargas se clasifican por sistema', () => {
  const d = clasificarDescargas(nuevo().version.archivos);
  assert.deepEqual(d.map((x) => [x.sistema, x.archivos.map((a) => a.nombre)]), [['Windows', ['Instalador', 'Portable']], ['Linux', ['.deb']]]);
});

test('icono, nombre, enlaces y color', () => {
  assert.equal(elegirIcono(['docs/captura.svg', 'assets/icon-small.svg', 'assets/icon.svg']), 'assets/icon.svg');
  assert.equal(elegirIcono(['README.md', 'docs/captura.svg']), null);
  assert.equal(nombreLegible('mi-app_nueva'), 'Mi app nueva');
  assert.equal(enlaceSeguro('http://ejemplo.es'), null);
  for (const c of ['#000000', '#8d1023', '#1e3a99', '#f2b41f']) assert.ok(contraste(colorDeEspuma(c), '#16181b') >= 6, c);
});

test('si GitHub falla o no devuelve nada, no se toca lo que hay', async (t) => {
  const carpeta = await mkdtemp(join(tmpdir(), 'dmgtools-'));
  t.after(() => rm(carpeta, { recursive: true, force: true }));
  t.mock.method(globalThis, 'fetch', async () => new Response('[]', { status: 200 }));
  await assert.rejects(leerGitHub(carpeta), /ningún proyecto/);
  globalThis.fetch.mock.mockImplementation(async () => new Response('', { status: 503 }));
  await assert.rejects(leerGitHub(carpeta), /503/);
  assert.deepEqual(await readdir(carpeta), []);
});

test('no se listan forks, archivados, ocultos ni los repositorios de la propia web', async (t) => {
  const carpeta = await mkdtemp(join(tmpdir(), 'dmgtools-'));
  t.after(() => rm(carpeta, { recursive: true, force: true }));
  const base = { private: false, fork: false, archived: false, topics: [], description: 'x', created_at: '2027-01-01T00:00:00Z' };
  const lista = [
    { ...base, name: 'visible' }, { ...base, name: '.github' }, { ...base, name: 'dmgtools.github.io' }, { ...base, name: 'copia', fork: true },
    { ...base, name: 'viejo', archived: true }, { ...base, name: 'secreto', private: true }, { ...base, name: 'escondido', topics: ['no-mostrar'] },
  ];
  t.mock.method(globalThis, 'fetch', async (url) => (url.includes('/orgs/') ? Response.json(lista) : new Response('', { status: 404 })));
  await leerGitHub(carpeta);
  assert.deepEqual(JSON.parse(await readFile(join(carpeta, 'github.json'), 'utf8')).map((r) => r.nombre), ['visible']);
});
