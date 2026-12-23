import type { Entry } from '@/components/Search'
import { getPages } from '@/data/site'

export const dynamic = 'force-static'

/** What the search reads: one short entry per page, and one per product on the pages that list several. */
export async function GET() {
  const entries: Entry[] = (await getPages())
    .filter((p) => !['home', 'produse', 'harta-site'].includes(p.slug))
    .flatMap((p) => {
      const at = `/${p.slug}`
      const products = p.layout.flatMap((b) => (b.blockType === 'products' ? b.items : []))
      return [
        { t: p.title, k: p.meta.description, h: at, w: p.words ?? '' },
        ...products.map((i) => ({ t: i.name, k: (i.text?.[0] ?? i.specs?.map((s) => s.join(': ')).join(', ') ?? '').replace(/\*\*/g, ''), h: `${at}#${i.id}`, w: `${p.title} ${p.words ?? ''}` })),
      ]
    })
  return Response.json(entries)
}
