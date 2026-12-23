import type { Index } from '@/components/Finder'
import { getGroups, getMakes, makeHref } from '@/data/site'

export const dynamic = 'force-static'

const KIND: Record<string, string> = {
  'piese-tractor': 'tractor',
  'piese-utilaje-constructii': 'utilaj de construcții',
  'piese-incarcator-telescopic': 'încărcător telescopic',
  'piese-combine': 'combină',
}

/** What the search box reads: makes with their models, then kinds of parts and single products. */
export async function GET() {
  const [groups, makes] = await Promise.all([getGroups(), getMakes()])
  const index: Index = {
    m: makes.map((m) => ({ n: m.name, k: KIND[m.group]!, h: makeHref(m), s: m.series.map((s) => [s.t, s.m]) })),
    x: groups.flatMap((g) => {
      const at = `/produse/${g.slug}`
      return [
        { n: g.title, k: 'categorie de produse', h: at },
        ...(g.parts ?? []).map((p) => ({ n: p.title, k: 'categorie de piese pentru tractor', h: p.href })),
        ...(g.items ?? []).map((p) => ({ n: p.name, k: [p.note, ...(p.codes ?? [])].filter(Boolean).join(', '), h: p.href })),
      ]
    }),
  }
  return Response.json(index)
}
