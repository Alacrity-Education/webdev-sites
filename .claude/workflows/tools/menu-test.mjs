// node menu-test.mjs <url> <outdir> [name]   tests every SiteMenu dropdown from 1920 to 320 px, saves screenshots.
// A menu without dropdowns: the links in the bar and the phone list. Screenshots start with the site's name, or [name].
import { launch, photos } from './lib.mjs'
import { mkdirSync } from 'node:fs'
const [url, out, given] = process.argv.slice(2); mkdirSync(out, { recursive: true })
const at = new URL(url); const site = (given || at.host.replace(/\.webdev\.alacrity\.ro$/, '') + at.pathname).replace(/[^\w-]+/g, '-').replace(/^-|-$/g, '')
const b = await launch(); let bad = 0
const ok = (c, m) => { if (!c) { bad++; console.log('FAIL', m) } }
const inView = (el) => el.evaluate((e) => { const r = e.getBoundingClientRect(); return r.width > 0 && r.left >= 0 && r.right <= document.documentElement.clientWidth + 0.5 })
const tapOn = (l, touch) => (touch ? l.tap() : l.click())
// The list behind the menu button when there are no groups: every link by Tab, on the screen, Escape and second tap.
async function phoneList(p, w, touch) {
  const burger = p.locator('.sm-burger'), list = p.locator('.sm-list'); const n = await list.locator('a:visible').count()
  const open = async () => (await burger.getAttribute('aria-expanded')) === 'true' && (await list.isVisible())
  ok(await open(), `${w} list opens`); ok(n > 0, `${w} list has no links`); ok(await inView(list), `${w} list inside the screen`)
  ok(await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth), `${w} horizontal overflow with the list open`)
  await tapOn(burger, touch); ok(!(await open()), `${w} second tap closes`)
  await burger.focus(); await p.keyboard.press('Enter'); ok(await open(), `${w} list opens with Enter`)
  const reached = new Set()
  for (let i = 0; i < n + 15 && reached.size < n; i++) {
    await p.keyboard.press('Tab')
    const f = await list.evaluate((l) => { const e = document.activeElement; if (!l.contains(e)) return null
      const r = e.getBoundingClientRect(); const top = document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2)
      return { i: [...l.querySelectorAll('a')].indexOf(e), text: e.textContent.trim(), seen: r.left >= 0 && r.right <= document.documentElement.clientWidth + 0.5 && r.top >= 0 && r.bottom <= innerHeight + 0.5 && (e === top || e.contains(top)) } })
    if (!f) break
    if (f.i >= 0) reached.add(f.i); ok(f.seen, `${w} "${f.text}" is on the screen when it has focus`)
  }
  ok(reached.size === n, `${w} Tab reaches ${reached.size} of ${n} links`)
  await p.keyboard.press('Escape'); ok(!(await open()), `${w} Escape closes from inside the list`)
  ok(await burger.evaluate((e) => e === document.activeElement), `${w} focus returns to the menu button`)
  return n
}
try {
  await Promise.all([1920, 1440, 1280, 1024, 375, 320].map(async (w) => {
    const touch = w < 1000
    const ctx = await b.newContext({ viewport: { width: w, height: w < 700 ? 812 : 900 }, hasTouch: touch, isMobile: touch })
    await photos(ctx); const p = await ctx.newPage(); p.setDefaultTimeout(4000); await p.goto(url, { waitUntil: "load", timeout: 180000 }); await p.waitForTimeout(1200)
    ok(await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth), `${w} horizontal overflow`)
    const burger = p.locator('.sm-burger'); const phone = await burger.isVisible()
    if (phone) {
      await burger.focus(); await p.keyboard.press('Enter'); ok(await burger.getAttribute('aria-expanded') === 'true', `${w} burger Enter`)
      await p.keyboard.press('Escape'); ok(await burger.getAttribute('aria-expanded') === 'false', `${w} burger Escape`)
      touch ? await burger.tap() : await burger.click(); ok(await burger.getAttribute('aria-expanded') === 'true', `${w} burger tap`)
      await p.screenshot({ path: `${out}/${site}-menu-${w}-list.png` })
    }
    const t = p.locator('.sm-top'); const n = await t.count(); if (n) console.log(w, phone ? 'phone list' : 'bar', n, 'dropdowns')
    if (!n && !(await p.locator('.sm-list').count())) ok(false, `${w} no SiteMenu found`)
    else if (!n && phone) console.log(w, 'phone list, no dropdowns:', await phoneList(p, w, touch), 'links tested')
    else if (!n) {
      const links = await p.locator('.sm-list a').all(); ok(links.length > 0, `${w} bar has no links`); ok(w >= 700, `${w} no menu button on a phone`)
      for (const l of links) ok(await inView(l), `${w} "${(await l.innerText()).trim()}" inside the screen`)
      await p.screenshot({ path: `${out}/${site}-menu-${w}-bar.png` }); console.log(w, 'bar, no dropdowns:', links.length, 'links on the screen')
    }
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
      if (!phone) { const hit = await panel.evaluate((e) => { const a = e.getBoundingClientRect()
        return [...e.closest('.sm').querySelectorAll('.sm-top, .sm-plain > a, .sm-cta a, .sm-extra :is(a, button)')].filter((x) => { const r = x.getBoundingClientRect()
          return Math.min(a.right, r.right) - Math.max(a.left, r.left) > 1 && Math.min(a.bottom, r.bottom) - Math.max(a.top, r.top) > 1 }).map((x) => x.textContent.trim()) })
        ok(!hit.length, `${name} panel covers "${hit.join('", "')}" in the bar`) }
      await p.screenshot({ path: `${out}/${site}-menu-${w}-${i}.png` })
      phone ? (touch ? await tr.tap() : await tr.click()) : await tr.click(); ok(!(await exp()), `${name} second click closes`)
    }
    await ctx.close()
  }))
} finally { await b.close() }
console.log(bad ? `${bad} failures` : 'all passed'); process.exit(bad ? 1 : 0)
