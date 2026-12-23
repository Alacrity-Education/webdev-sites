import type { Entry } from '@/components/Search'
import { getCatalog, hrefOf } from '@/data/site'

export const dynamic = 'force-static'

/** What the product search reads: one short entry per product. */
export async function GET() {
  const seen = new Set<string>()
  const entries: Entry[] = []
  for (const c of await getCatalog()) {
    if (!c.products.length) entries.push({ t: c.title, k: '', c: c.sub, h: hrefOf(c), w: '' })
    for (const p of c.products) {
      if (seen.has(p.id)) continue
      seen.add(p.id)
      entries.push({ t: p.type, k: p.own ? '' : p.name, c: c.title, h: `/produs/${p.slug}`, w: `${p.model ?? ''} ${c.sub}` })
    }
  }
  return Response.json(entries)
}
