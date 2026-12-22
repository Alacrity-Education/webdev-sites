import { cache } from 'react'
import { data } from '@/data'
import type { Fond, Nav, PageDoc, Site } from './types'

// src/data reads any folder in content/, but its types only know the CMS collections.
type Loose = {
  find: (a: Record<string, unknown>) => Promise<{ docs: unknown[] }>
  findGlobal: (a: Record<string, unknown>) => Promise<unknown>
}
const source = data as unknown as Loose

export const FONDS = '/vanatoare/fonduri-gestionate'
export const ha = (n: number) => `${String(n).replace(/\B(?=(\d{3})+$)/g, '.')}\u00a0ha`

const cap = (s: string) => s.charAt(0).toLocaleUpperCase('ro') + s.slice(1)

/** In the order of their numbers. */
export const getFonds = cache(
  async () => (await source.find({ collection: 'fonds', limit: 0, depth: 0, sort: 'id' })).docs as Fond[],
)
export const getSite = cache(async () => (await source.findGlobal({ slug: 'site' })) as Site)
export const getNav = cache(async () => (await source.findGlobal({ slug: 'header' })) as Nav)

const fondPage = (f: Fond, all: Fond[]): PageDoc => {
  const i = all.indexOf(f)
  const share = (n: number) => {
    const p = (n / f.total) * 100
    return n === 0 ? '0%' : p < 1 ? 'sub 1%' : `${Math.round(p)}%`
  }
  const row = (label: string, n: number) => [label, ha(n), share(n)]
  const next = [all[i - 1], all[i + 1]].filter((x): x is Fond => !!x)
  return {
    id: 1000 + f.id,
    slug: `${FONDS.slice(1)}/${f.slug}`,
    title: f.name,
    meta: {
      title: `Fondul nr. ${f.id} ${f.name}`,
      description: `Fondul cinegetic nr. ${f.id} ${f.name}: limite, suprafața de ${ha(f.total)} și categoriile de folosință.`,
    },
    hero: { number: f.id, title: f.name, lead: `Fond cinegetic gestionat de A.V.P.S. Ialomița. Suprafață totală: **${ha(f.total)}**.` },
    layout: [
      { blockType: 'facts', heading: 'Limite', items: [['Nord', cap(f.north)], ['Est', cap(f.east)], ['Sud', cap(f.south)], ['Vest', cap(f.west)]] },
      {
        blockType: 'table',
        heading: 'Suprafața pe categorii de folosință',
        head: ['Categorie', 'Suprafață', 'Din total'],
        rows: [
          row('Luciu de apă', f.water),
          row('Pădure', f.forest),
          row('Arabil, fânețe, vii, livezi', f.arable),
          row('Pășuni, izlazuri', f.pasture),
          row('Neproductivă cinegetic', f.unproductive),
          ['Total', ha(f.total), '100%'],
        ],
        note: 'Sursa: fișa fondului de pe site-ul oficial. Procentele sunt rotunjite.',
      },
      {
        blockType: 'links',
        heading: 'Harta fondului',
        items: [
          {
            label: f.photos > 1 ? 'Fișa oficială, cu hartă și galerie foto' : 'Fișa oficială, cu hartă',
            href: f.official,
          },
        ],
      },
      ...(f.documents ? [{ blockType: 'links' as const, heading: 'Documentele grupei', items: f.documents }] : []),
      {
        blockType: 'cards',
        heading: 'Alte fonduri',
        tint: true,
        items: [
          ...next.map((n) => ({ title: `Fondul nr. ${n.id} ${n.name}`, text: ha(n.total), href: `${FONDS}/${n.slug}` })),
          { title: 'Toate cele 16 fonduri', text: 'Lista completă, cu suprafețe', href: FONDS },
        ],
      },
    ],
  }
}

export const getPages = cache(async () => {
  const [pages, fonds] = await Promise.all([
    source.find({ collection: 'pages', limit: 0, depth: 0 }) as Promise<{ docs: PageDoc[] }>,
    getFonds(),
  ])
  return [...pages.docs, ...fonds.map((f) => fondPage(f, fonds))]
})
export const getPage = cache(async (slug: string) => (await getPages()).find((p) => p.slug === slug) ?? null)
