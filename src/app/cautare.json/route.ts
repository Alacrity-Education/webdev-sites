import type { Entry } from '@/components/Search'
import { getProducts } from '@/data/site'
import { lei } from '@/utilities/format'

export const dynamic = 'force-static'

/** What the product search reads: one short entry per product. */
export async function GET() {
  const entries: Entry[] = (await getProducts()).map((p) => ({
    t: p.name,
    p: lei(p.price),
    c: p.category,
    h: p.href,
    w: [p.model, p.model.replace(/-/g, ''), p.code, p.maker, p.pack, ...p.specs].filter(Boolean).join(' '),
  }))
  return Response.json(entries)
}
