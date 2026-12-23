/** Typed shortcuts over the JSON reader. {{contact.phone}} in a text is filled in from content/globals/site.json. */
import { cache } from 'react'
import type { Nav } from '@/Header/Component'
import type { Page, Site, Term } from '@/types'
import { data } from '.'

export const getSite = cache(async () => (await data.findGlobal({ slug: 'site' })) as Site)

const fill = <T>(value: T, site: Site): T => {
  if (typeof value === 'string')
    return value.replace(/\{\{([\w.]+)\}\}/g, (_, path: string) => {
      const found = path.split('.').reduce<unknown>((o, k) => (o as Record<string, unknown> | undefined)?.[k], site)
      if (typeof found !== 'string') throw new Error(`content: no text for {{${path}}} in globals/site.json`)
      return found
    }) as T
  if (Array.isArray(value)) return value.map((v) => fill(v, site)) as T
  if (value && typeof value === 'object') return Object.fromEntries(Object.entries(value).map(([k, v]) => [k, fill(v, site)])) as T
  return value
}

export const getGlobal = async <T>(slug: string) => fill(await data.findGlobal({ slug }), await getSite()) as T
export const getNav = () => getGlobal<Nav>('header')
export const getTerms = async () => (await getGlobal<{ items: Term[] }>('glossary')).items

export const getPages = cache(async () => {
  const { docs } = await data.find({ collection: 'pages', sort: 'id', limit: 0, depth: 6 })
  return fill(docs as unknown as Page[], await getSite())
})
export const getPage = async (slug: string) => (await getPages()).find((p) => p.slug === slug)
