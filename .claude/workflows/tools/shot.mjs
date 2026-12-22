// node shot.mjs <outdir> <name> <url> [widths=1440,375] [full|fold]   PHOTOS=off blocks linked photos
import { launch, photos } from './lib.mjs'
const [out, name, url, widths = '1440,375', mode = 'full'] = process.argv.slice(2)
const b = await launch()
try {
  await Promise.all(widths.split(',').map(async (w) => {
    const p = await b.newPage({ viewport: { width: +w, height: +w < 700 ? 812 : 900 } })
    const arrived = await photos(p)
    await p.goto(url, { waitUntil: 'load', timeout: 180000 })
    await p.waitForTimeout(1500); await arrived()
    await p.screenshot({ path: `${out}/${name}-${w}-fold.png` })
    if (mode === 'full') {
      await p.evaluate(async () => {
        const ims = [...document.images]; ims.forEach((i) => (i.loading = 'eager')) })
      await p.waitForTimeout(300); await arrived()
      await p.evaluate(async () => {
        const ims = [...document.images]
        await Promise.race([Promise.all(ims.map((i) => i.decode().catch(() => {}))), new Promise((r) => setTimeout(r, 8000))])
        for (let y = 0; y < Math.min(document.body.scrollHeight, 15000); y += 700) { scrollTo(0, y); await new Promise((r) => setTimeout(r, 60)) }
        scrollTo(0, 0)
      })
      await p.waitForTimeout(400)
      await p.screenshot({ path: `${out}/${name}-${w}.png`, fullPage: true })
    }
    await p.close()
  }))
} finally { await b.close() }
