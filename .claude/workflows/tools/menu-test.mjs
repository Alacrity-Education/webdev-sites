// node menu-test.mjs <url> <outdir>   tests every SiteMenu dropdown at 1440, 1024 and 375 px, saves screenshots
import { launch } from './lib.mjs'
import { mkdirSync } from 'node:fs'
const [url, out] = process.argv.slice(2); mkdirSync(out, { recursive: true })
const b = await launch(); let bad = 0
const ok = (c, m) => { if (!c) { bad++; console.log('FAIL', m) } }
const inView = (el) => el.evaluate((e) => { const r = e.getBoundingClientRect(); return r.width > 0 && r.left >= 0 && r.right <= document.documentElement.clientWidth + 0.5 })
try {
  await Promise.all([1440, 1024, 375].map(async (w) => {
    const touch = w < 1000
    const ctx = await b.newContext({ viewport: { width: w, height: w < 700 ? 812 : 900 }, hasTouch: touch, isMobile: touch })
    const p = await ctx.newPage(); p.setDefaultTimeout(4000); await p.goto(url, { waitUntil: "load", timeout: 30000 }); await p.waitForTimeout(1200)
    ok(await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth), `${w} horizontal overflow`)
    const burger = p.locator('.sm-burger'); const phone = await burger.isVisible()
    if (phone) {
      await burger.focus(); await p.keyboard.press('Enter'); ok(await burger.getAttribute('aria-expanded') === 'true', `${w} burger Enter`)
      await p.keyboard.press('Escape'); ok(await burger.getAttribute('aria-expanded') === 'false', `${w} burger Escape`)
      touch ? await burger.tap() : await burger.click(); ok(await burger.getAttribute('aria-expanded') === 'true', `${w} burger tap`)
      await p.screenshot({ path: `${out}/menu-${w}-closed-groups.png` })
    }
    const t = p.locator('.sm-top'); const n = await t.count(); ok(n > 0, `${w} no dropdowns found`); console.log(w, phone ? 'phone list' : 'bar', n, 'dropdowns')
    for (let i = 0; i < n; i++) {
      const tr = t.nth(i); const panel = p.locator(`[data-panel="${await tr.getAttribute("data-trigger")}"]`); const name = `${w} "${(await tr.innerText()).trim()}"`
      const exp = async () => (await tr.getAttribute('aria-expanded')) === 'true' && (await panel.isVisible())
      for (const k of ['Enter', 'Space']) {
        await tr.focus(); await p.keyboard.press(k); ok(await exp(), `${name} ${k} opens`)
        await p.keyboard.press('Tab'); ok(await panel.evaluate((e) => e.contains(document.activeElement)), `${name} Tab enters the panel`)
        await p.keyboard.press('Escape'); ok(!(await exp()), `${name} Escape closes`)
        ok(await tr.evaluate((e) => e === document.activeElement), `${name} focus returns`)
      }
      if (phone) { touch ? await tr.tap() : await tr.click(); ok(await exp(), `${name} tap opens`) }
      else { await p.mouse.move(5, 700); await tr.hover(); ok(await exp(), `${name} hover opens`); await tr.click(); ok(await exp(), `${name} click keeps open`) }
      ok(await inView(panel), `${name} panel inside the screen`)
      await p.screenshot({ path: `${out}/menu-${w}-${i}.png` })
      phone ? (touch ? await tr.tap() : await tr.click()) : await tr.click(); ok(!(await exp()), `${name} second click closes`)
    }
    await ctx.close()
  }))
} finally { await b.close() }
console.log(bad ? `${bad} failures` : 'all passed'); process.exit(bad ? 1 : 0)
