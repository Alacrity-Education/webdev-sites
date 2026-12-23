import { getCatalog } from '@/data/catalog'

export const dynamic = 'force-static'

/** What the product search loads: the categories, then every product with the number of its category. */
export async function GET() {
  const c: [string, string][] = []
  const p: [string, string, number, string][] = []
  for (const g of await getCatalog())
    for (const b of g.brands) {
      const brand = b.short ?? b.title
      const at = `/magazin/${g.slug}/${b.slug}`
      if (b.products) {
        c.push([brand, at])
        for (const x of b.products) p.push([x.n, x.c, c.length - 1, x.u])
      }
      for (const s of b.sections ?? [])
        for (const sub of s.subs) {
          c.push([`${brand}, ${sub.title}`, `${at}/${sub.slug}`])
          for (const x of sub.products) p.push([x.n, x.c, c.length - 1, x.u])
        }
    }
  return Response.json({ c, p })
}
