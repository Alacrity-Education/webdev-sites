import type { Entry } from '@/components/Search'
import { versions } from '@/components/Specs'
import { getBrands, getCatalog, getStock, brandId } from '@/data/site'

export const dynamic = 'force-static'

/** What the product search reads: one short entry per machine, category, brand and stock item. */
export async function GET() {
  const [catalog, stock, brands] = await Promise.all([getCatalog(), getStock(), getBrands()])
  const entries: Entry[] = [
    ...stock.map((s) => ({ t: s.name, k: s.fact, c: 'Utilaje prezentate', h: `/utilaje-pe-stoc/${s.slug}`, w: catalog.find((c) => c.slug === s.category)!.title })),
    ...catalog.map((c) => ({ t: c.title, k: c.brands.slice(0, 5).join(', '), c: 'Categorie', h: `/produse/${c.slug}`, w: '' })),
    ...catalog.flatMap((c) =>
      c.models.map((m) => {
        const v = versions(m)
        return { t: m.name === c.title ? `${m.name}` : m.name, k: v.length > 1 ? `${v.length} versiuni` : (m.text?.[0]?.split('. ')[0] ?? ''), c: c.title, h: `/produse/${c.slug}#${m.slug}`, w: `${m.brand} ${v.join(' ')} ${(m.tables ?? []).flatMap((t) => ('rows' in t && c.slug === 'anvelope' ? t.rows.map((r) => r.join(' ')) : [])).join(' ')} ${c.slug === 'anvelope' ? (m.list ?? []).join(' ') : ''}` }
      }),
    ),
    { t: 'Seko Green Line', k: 'Biotocătoare-mixere, mașini de întors compostul, separatoare', c: 'Compostare', h: '/seko-green-line', w: 'deșeuri verzi Samurai SCV' },
    { t: 'Culegătoare de porumb', k: 'Noi sau second-hand', c: 'Culegătoare și cultivator', h: '/oferte-promotionale#culegatoare', w: 'Geringhoff Oros Olimac' },
    { t: 'Cultivator ALP ROMANIA', k: '5, 7 sau 9 rânduri', c: 'Culegătoare și cultivator', h: '/oferte-promotionale#cultivator', w: 'prășitoare' },
    ...brands.map((b) => ({ t: b.name, k: 'Marcă', c: 'Mărci', h: `/marci#${brandId(b.name)}`, w: '' })),
  ]
  return Response.json(entries)
}
