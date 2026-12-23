import type { Entry } from '@/components/Search'
import { getCatalog, getPage, productId } from '@/data/site'

export const dynamic = 'force-static'

/** What the product search reads: one short entry per card, and one per range without a catalogue. */
export async function GET() {
  const cards: Entry[] = (await getCatalog()).flatMap((c) =>
    c.sections.flatMap((s) =>
      s.products.map((p) => ({
        t: p.name,
        k: p.variants.length > 1 ? `${p.text} ${p.variants.length} variante.`.trim() : p.text,
        c: c.title,
        h: `/produse/${c.slug}#${productId(p)}`,
        w: `${s.title} ${p.variants.map((v) => `${v.code} ${v.cells.join(' ')}`).join(' ')}`,
      })),
    ),
  )
  const lines: Entry[] = ((await getPage('produse'))?.layout ?? []).flatMap((b) =>
    b.blockType === 'lines'
      ? b.items.map((l) => ({ t: l.label, k: (l.brands ?? []).join(', '), c: b.title ?? '', h: `/produse#${l.id}`, w: l.find ?? '' }))
      : [],
  )
  return Response.json([...lines, ...cards])
}
