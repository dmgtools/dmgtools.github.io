// Servidor mínimo para ver publico/ (o la carpeta que se le diga: probador) en http://127.0.0.1:4180
import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { extname, join, normalize } from 'node:path';
import { fileURLToPath } from 'node:url';
const RAIZ = fileURLToPath(new URL(`../${process.argv[2] === 'probador' ? 'probador' : 'publico'}`, import.meta.url));
const TIPOS = { '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript', '.svg': 'image/svg+xml', '.png': 'image/png', '.woff2': 'font/woff2' };
createServer(async (pet, res) => {
  const ruta = normalize(decodeURIComponent(new URL(pet.url, 'http://x').pathname)).replace(/^(\.\.[/\\])+/, '');
  try {
    const cuerpo = await readFile(join(RAIZ, ruta.endsWith('/') ? `${ruta}index.html` : ruta));
    res.writeHead(200, { 'Content-Type': TIPOS[extname(ruta) || '.html'] ?? 'application/octet-stream' }).end(cuerpo);
  } catch {
    res.writeHead(404).end('No encontrado');
  }
}).listen(4180, '127.0.0.1', () => console.log('http://127.0.0.1:4180'));
