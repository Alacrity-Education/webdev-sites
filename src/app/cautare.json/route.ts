import { price } from '@/components/price'
import { productId } from '@/components/Products'
import type { Entry } from '@/components/Search'
import { getLabs, labHref } from '@/data/site'

export const dynamic = 'force-static'

/** What the search reads: laboratories, their equipment and their documents. */
export async function GET() {
  const entries: Entry[] = (await getLabs()).flatMap((l) => [
    { t: l.title, p: 'Laborator', c: l.group, h: labHref(l), w: `${l.lead} ${l.covers?.items.join(' ') ?? ''}` },
    ...(l.list?.sections ?? []).flatMap((s, i) =>
      s.products.map((p, k) => ({ t: p.name, p: price(p.price), c: l.title, h: `${labHref(l)}#${productId(i, k)}`, w: `${p.code ?? ''} ${s.title} ${p.note ?? ''}` })),
    ),
    ...l.docs.map((d) => ({ t: d.label, p: 'Document PDF', c: l.title, h: d.href, w: d.text ?? '' })),
  ])
  return Response.json(entries)
}
