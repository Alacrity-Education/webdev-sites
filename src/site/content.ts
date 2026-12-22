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
export const fondHref = (f: Fond) => `${FONDS}/${f.slug}`

/** In the order of their numbers. */
export const getFonds = cache(
  async () => (await source.find({ collection: 'fonds', limit: 0, depth: 0, sort: 'id' })).docs as Fond[],
)
export const getSite = cache(async () => (await source.findGlobal({ slug: 'site' })) as Site)
export const getNav = cache(async () => (await source.findGlobal({ slug: 'header' })) as Nav)

const fondPage = (f: Fond): PageDoc => ({
  id: 1000 + f.id,
  slug: fondHref(f).slice(1),
  title: f.name,
  meta: {
    title: `Fondul cinegetic nr. ${f.nr} ${f.name}`,
    description: `Fondul cinegetic nr. ${f.nr} ${f.name}, repartizat clubului ${f.club}: descrierea limitelor și harta, așa cum le publică A.J.V.P.S. Bacău.`,
  },
  hero: {
    title: `Fondul nr. ${f.nr} ${f.name}`,
    lead: `Fond cinegetic al [clubului ${f.club}](/organizare/cluburi/${f.clubSlug}).`,
  },
  layout: [
    {
      blockType: 'facts',
      heading: 'Descrierea limitelor',
      items: f.limits,
      note: `${f.limits.some(([, t]) => /\bOS\b/.test(t)) ? 'În text, „OS” înseamnă ocol silvic. ' : ''}Sursa: [pagina fondului](${f.official}) de pe site-ul asociației.`,
    },
    {
      blockType: 'map',
      heading: 'Harta fondului',
      photo: {
        src: f.map,
        width: f.mapWidth,
        height: 1024,
        alt: `Harta fondului cinegetic nr. ${f.nr} ${f.name}, publicată de asociație`,
      },
      full: f.mapFull,
      note: /Poloboc/.test(f.map) ? 'Harta este cea publicată de asociație, scanată.' : 'Linia portocalie arată limitele fondurilor. Harta este cea publicată de asociație.',
    },
    { blockType: 'fonds', heading: `Fondurile clubului ${f.club}`, club: f.club, tint: true },
  ],
})

export const getPages = cache(async () => {
  const [pages, fonds] = await Promise.all([
    source.find({ collection: 'pages', limit: 0, depth: 0 }) as Promise<{ docs: PageDoc[] }>,
    getFonds(),
  ])
  return [...pages.docs, ...fonds.map(fondPage)]
})
export const getPage = cache(async (slug: string) => (await getPages()).find((p) => p.slug === slug) ?? null)
