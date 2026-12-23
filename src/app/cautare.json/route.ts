import type { Entry } from '@/components/Search'
import { categoryHref, getCatalog, productId, twin } from '@/data/site'

export const dynamic = 'force-static'

/** What the product search reads: one short entry per product, and the lists of signs and extinguishers. */
export async function GET() {
  const entries: Entry[] = (await getCatalog()).flatMap((c) => [
    ...c.products.map((p) => ({
      t: p.name,
      k: [p.kind, p.code ? `cod ${p.code}` : twin(c, p)].filter(Boolean).join(', '),
      c: c.title,
      h: `${categoryHref(c)}#${productId(c, p)}`,
      w: [...(p.specs ?? []).filter(([k]) => /^(Material|Partea|Talpă|Fețe|Conținut|Lentilă)/.test(k)).map(([, v]) => v), ...(p.features ?? []).slice(0, 4)].join(' '),
    })),
    ...(c.lists ?? []).map((l) => ({ t: l.title, k: l.items.slice(0, 4).join(', '), c: c.title, h: categoryHref(c), w: l.items.join(' ') })),
  ])
  return Response.json(entries)
}
