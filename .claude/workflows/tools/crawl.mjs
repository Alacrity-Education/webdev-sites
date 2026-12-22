// node crawl.mjs <origin>   every internal page, link target, #fragment and image; page basics
const origin = process.argv[2].replace(/\/$/, ''); const seen = new Map(), assets = new Map(), ext = new Set(), linked = new Map(); let bad = 0
const say = (m) => { bad++; console.log('BAD', m) }
let q = ['/']; seen.set('/', '')
const frag = []
while (q.length) {
  const batch = q.splice(0, 8)
  await Promise.all(batch.map(async (u) => {
    const r = await fetch(origin + u); if (!r.ok) return say(`${r.status} ${u} linked from ${seen.get(u)}`)
    const h = await r.text(); const ids = new Set([...h.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1])); seen.set(u, ids)
    if (!/<html[^>]*lang="/.test(h)) say(`${u} no lang`); if (!/<title>[^<]+/.test(h)) say(`${u} no title`)
    if (!/name="description" content="[^"]+/.test(h)) say(`${u} no description`); if ((h.match(/<h1[\s>]/g) || []).length !== 1) say(`${u} h1 count`)
    if (!/Site neoficial|nem hivatalos|unofficial (web)?site/i.test(h)) say(`${u} no unofficial notice`)
    if (/alacrity\.education|cms\.alacrity/i.test(h)) say(`${u} mentions alacrity.education/cms`)
    if (!/noindex/.test((r.headers.get('x-robots-tag') || '') + h)) say(`${u} no noindex`)
    for (const m of h.matchAll(/<a\b[^>]*\shref="([^"]+)"/g)) { const x = m[1].replaceAll('&amp;', '&'); if (/^(mailto|tel):/.test(x)) continue
      const v = new URL(x, origin + u); if (v.origin !== origin) { ext.add(v.href); continue }
      const k = v.pathname; if (v.hash.length > 1) frag.push([u, k, decodeURIComponent(v.hash.slice(1))])
      if (/\.(pdf|webp|jpe?g|png|svg|docx?)$/i.test(k)) assets.set(k, u); else if (!seen.has(k)) { seen.set(k, u); q.push(k) } }
    for (const m of h.matchAll(/<(?:img|source)\b[^>]*>/g)) { if (m[0].startsWith('<img') && !/\salt=/.test(m[0])) say(`${u} img without alt`)
      for (const s of m[0].matchAll(/\ssrc(?:set)?="([^"]+)"/gi)) for (const c of s[1].split(/,\s+/)) { const v = new URL(c.trim().split(' ')[0].replaceAll('&amp;', '&'), origin); v.origin === origin ? assets.set(v.pathname, u) : /^https?:$/.test(v.protocol) && linked.set(v.href, u) } }
  }))
}
for (const [u, k, f] of frag) { const ids = seen.get(k); if (ids?.has && !ids.has(f)) say(`${u} -> ${k}#${f} missing`) }
const a = [...assets]; while (a.length) await Promise.all(a.splice(0, 12).map(async ([k, u]) => { const r = await fetch(origin + k, { method: 'HEAD' }); if (!r.ok) say(`${r.status} ${k} on ${u}`) }))
// Photos linked from other websites: ask as a browser on our page would, a few at a time.
const l = [...linked]; while (l.length) await Promise.all(l.splice(0, 3).map(async ([k, u]) => {
  if (k.startsWith('http:')) return say(`${u} photo over http, browsers block it: ${k}`)
  try { const r = await fetch(k, { headers: { referer: origin + '/' }, signal: AbortSignal.timeout(20000) }); const t = r.headers.get('content-type') || '', n = (await r.arrayBuffer()).byteLength
    if (!r.ok || !t.startsWith('image/')) return say(`${u} linked photo gives ${r.status} ${t}: ${k}`)
    if (/same-(origin|site)/.test(r.headers.get('cross-origin-resource-policy') || '')) return say(`${u} linked photo may not be shown on other sites: ${k}`)
    if (n > 1e6) say(`${u} linked photo is ${(n / 1e6).toFixed(1)} MB, make a smaller copy: ${k}`)
  } catch (e) { say(`${u} linked photo does not load (${e.name}): ${k}`) } }))
const nf = await fetch(origin + '/pagina-inexistenta-xyz'); if (nf.status !== 404) say(`missing page gives ${nf.status}`)
console.log(`${seen.size} pages, ${assets.size} files, ${linked.size} linked photos, ${ext.size} external links; ${bad} problems`); if (process.argv[3] === 'ext') console.log([...ext].sort().join('\n'))
