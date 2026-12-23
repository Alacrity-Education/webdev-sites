import type { Entry } from '@/components/Search'
import { getCatalog, getSpecials, rowName } from '@/data/site'

export const dynamic = 'force-static'

/** What the product search reads: one short entry for each published line and each special belt. */
export async function GET() {
  const rows: Entry[] = (await getCatalog()).flatMap((c) =>
    c.sections.flatMap((s) => {
      const h = `/produse/${c.slug}#${s.id}`
      const w = [c.lead, c.names, s.title].filter(Boolean).join(' ')
      if (!s.rows) return [{ t: s.title, k: '', c: c.title, h, w }]
      return s.rows.map((r) => ({
        t: [r.p, r.l].filter(Boolean).join(' '),
        k: [r.mm && `${r.mm} mm`, r.cod && `cod ${r.cod}`, r.lat && `lățime ${r.lat}`, r.obs, r.prod].filter(Boolean).join(', '),
        c: c.title,
        h,
        w,
        i: rowName(r),
        n: Number((r.mm ?? r.l ?? '').replace(',', '.')) || undefined,
      }))
    }),
  )
  const specials: Entry[] = (await getSpecials()).flatMap((s) =>
    s.items.map((i) => ({ t: i.name, k: 'Curea specială', c: s.title, h: `/curele-speciale/${s.slug}#${i.id}`, w: `${s.lead}`, i: `${i.name} (${s.title})` })),
  )
  return Response.json([...rows, ...specials])
}
