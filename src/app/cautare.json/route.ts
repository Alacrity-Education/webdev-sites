import type { Entry } from '@/components/Search'
import { getCatalog } from '@/data/site'
import type { Product } from '@/types'

export const dynamic = 'force-static'

/** Models are written "KBM 32 Q" and typed "kbm32q": the search needs both. */
const tight = (s: string) => s.replace(/[\s/-]+/g, '')
const sizes = (p: Product) => (p.sizes ?? []).flatMap((s) => (s.l.length ? s.l.map((l) => `${s.d}x${l}`) : [s.d])).join(' ')

/** What the product search reads: one short entry per product. */
export async function GET() {
  const entries: Entry[] = (await getCatalog()).flatMap((g) =>
    g.subs.flatMap((s) => [
      ...(s.products ?? []).map((p) => ({
        t: p.title,
        k: p.key.map(([k, v]) => `${k}: ${v}`).slice(0, 2).join(', '),
        c: g.title,
        h: `/catalog/${g.slug}/${p.slug}`,
        w: [s.title, tight(p.model), p.maker, ...(p.table?.head.slice(1).flatMap((h) => [h, tight(h)]) ?? []), sizes(p)].join(' '),
      })),
      ...(s.items ?? []).map((i) => ({ t: i.title, k: i.variants.join(', '), c: g.title, h: `/catalog/${g.slug}#${i.slug}`, w: s.title })),
    ]),
  )
  return Response.json(entries)
}
