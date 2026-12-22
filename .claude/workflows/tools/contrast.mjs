// node contrast.mjs <origin> [path...]  text contrast on solid backgrounds (text over images is listed, not judged)
import { launch, photos } from './lib.mjs'
const [origin, ...paths] = process.argv.slice(2)
if (!paths.length) { const s = await (await fetch(origin + '/')).text(); paths.push('/', ...new Set([...s.matchAll(/<a\b[^>]*\shref="(\/[^"#?]*)/g)].map((m) => m[1]).filter((p) => !/\.\w+$/.test(p) && p !== '/'))) }
const b = await launch(); let bad = 0; const q = [...paths]
await Promise.all([1, 2, 3].map(async () => { const p = await b.newPage({ viewport: { width: 1440, height: 900 } }); await photos(p, { off: true })
  for (let u; (u = q.shift()); ) { await p.goto(origin + u, { waitUntil: 'load' }); await p.waitForTimeout(400)
    const r = await p.evaluate(() => { const cv = document.createElement('canvas').getContext('2d', { willReadFrequently: true })
      const rgba = (c) => { cv.clearRect(0, 0, 1, 1); cv.fillStyle = c; cv.fillRect(0, 0, 1, 1); const d = cv.getImageData(0, 0, 1, 1).data; return [d[0], d[1], d[2], d[3] / 255] }
      const lum = (c) => { const [r, g, b] = c.slice(0, 3).map((v) => ((v /= 255) <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4)); return 0.2126 * r + 0.7152 * g + 0.0722 * b }
      const out = new Set(); const w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT)
      while (w.nextNode()) { const t = w.currentNode.data.trim(), e = w.currentNode.parentElement; if (!t || !e.checkVisibility() || /SCRIPT|STYLE/.test(e.tagName)) continue
        const s = getComputedStyle(e), size = parseFloat(s.fontSize); let bg = null, n = e, img = false
        while (n && !bg) { const c = getComputedStyle(n); if (c.backgroundImage !== 'none') { img = true; break } const k = rgba(c.backgroundColor); if (k[3] > 0.98) bg = k; n = n.parentElement }
        if (img) continue; bg ||= [255, 255, 255]; const a = lum(rgba(s.color)), z = lum(bg), k = (Math.max(a, z) + 0.05) / (Math.min(a, z) + 0.05)
        const big = size >= 24 || (size >= 18.66 && +s.fontWeight >= 700); if (k < (big ? 3 : 4.5)) out.add(`${k.toFixed(2)} ${size}px "${t.slice(0, 40)}"`) }
      return [...out] })
    for (const x of r) { bad++; console.log(u, x) } } }))
await b.close(); console.log(`${paths.length} pages, ${bad} low-contrast texts`)
