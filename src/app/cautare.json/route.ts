import type { Entry } from '@/components/Search'
import { getCatalog, productId } from '@/data/site'

export const dynamic = 'force-static'

/** What the product search reads: one short entry per product. */
export async function GET() {
  const entries: Entry[] = (await getCatalog()).flatMap((c) =>
    c.sections.flatMap((s) => {
      const at = `/produse/${c.slug}`
      const named = (s.ask ?? '')
        .split(';')
        .map((t) => t.trim())
        .filter(Boolean)
        .map((t) => ({ t: t[0]!.toUpperCase() + t.slice(1), k: 'Detalii la cerere', c: c.title, h: `${at}#s${s.n}`, w: s.title }))
      const products = (s.products ?? []).map((p) => ({
        t: p.name,
        k: p.key ?? p.specs?.slice(0, 2).join('. ') ?? '',
        c: c.title,
        h: `${at}#${productId(s, p)}`,
        w: [p.code, ...(p.also ?? []), p.en, s.title].filter(Boolean).join(' '),
      }))
      const spares = s.brands ? [{ t: s.title, k: 'Piese de schimb pe mărci de înregistratoare', c: c.title, h: `${at}#s${s.n}`, w: s.brands.join(' ') }] : []
      return [...products, ...spares, ...named]
    }),
  )
  // The same data sheet can stand in two sections: one entry is enough.
  const seen = new Set<string>()
  return Response.json(entries.filter((e) => !seen.has(e.c + e.t + e.k) && seen.add(e.c + e.t + e.k)))
}
