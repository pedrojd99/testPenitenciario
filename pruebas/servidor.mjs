// Servidor local sin dependencias: estáticos más las reescrituras de vercel.json.
// Las funciones de /api solo se ejecutan con `vercel dev`.
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const RAIZ = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const TIPOS = { html: 'text/html', js: 'text/javascript', css: 'text/css', json: 'application/json', svg: 'image/svg+xml', png: 'image/png', woff2: 'font/woff2', txt: 'text/plain', xml: 'application/xml' };
const { rewrites } = JSON.parse(fs.readFileSync(path.join(RAIZ, 'vercel.json'), 'utf8'));

function destino(ruta) {
  const local = path.join(RAIZ, ruta);
  if (local.startsWith(RAIZ) && ruta !== '/' && fs.existsSync(local) && fs.statSync(local).isFile()) return local;
  for (const { source, destination } of rewrites) {
    const base = source.replace('/:path*', '');
    if (source === ruta) return path.join(RAIZ, destination);
    if (source !== base && ruta.startsWith(`${base}/`)) return path.join(RAIZ, destination.replace(':path*', ruta.slice(base.length + 1)));
  }
  return null;
}

const puerto = Number(process.argv[2] || 4173);
http.createServer((req, res) => {
  const f = destino(decodeURIComponent(new URL(req.url, 'http://x').pathname));
  if (!f || !fs.existsSync(f)) {
    res.writeHead(404, { 'Content-Type': 'application/json' });
    return res.end('{"error":"no_encontrado"}');
  }
  res.writeHead(200, { 'Content-Type': `${TIPOS[path.extname(f).slice(1)] || 'application/octet-stream'}; charset=utf-8`, 'Cache-Control': 'no-cache' });
  return fs.createReadStream(f).pipe(res);
}).listen(puerto, '127.0.0.1', () => console.log(`http://localhost:${puerto}`));
