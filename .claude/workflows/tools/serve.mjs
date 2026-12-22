// node serve.mjs <out dir> <port>   serves a built site like the live host: /a -> a.html, 404.html, noindex
import { createServer } from 'node:http'; import { readFile, stat } from 'node:fs/promises'; import path from 'node:path'
const [dir, port] = process.argv.slice(2); const T = { html: 'text/html; charset=utf-8', css: 'text/css', js: 'text/javascript', svg: 'image/svg+xml', webp: 'image/webp', png: 'image/png', jpg: 'image/jpeg', json: 'application/json', woff2: 'font/woff2', pdf: 'application/pdf', txt: 'text/plain; charset=utf-8', xml: 'application/xml', ico: 'image/x-icon' }
const root = path.resolve(dir)
createServer(async (q, r) => { let u = decodeURIComponent(new URL(q.url, 'http://x').pathname); if (u.length > 1) u = u.replace(/\/$/, '')
  for (const f of u === '/' ? ['/index.html'] : [u, u + '.html', u + '/index.html']) { const p = path.join(root, f); if (!p.startsWith(root)) break
    try { if (!(await stat(p)).isFile()) continue; const b = await readFile(p); r.writeHead(200, { 'content-type': T[p.split('.').pop()] || 'application/octet-stream', 'x-robots-tag': 'noindex' }); return r.end(b) } catch {} }
  r.writeHead(404, { 'content-type': T.html, 'x-robots-tag': 'noindex' }); r.end(await readFile(path.join(root, '404.html')).catch(() => 'not found')) }).listen(+port, '127.0.0.1')
