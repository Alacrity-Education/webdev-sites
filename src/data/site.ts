/** Typed shortcuts over the JSON reader. "page:hotel#galerie" becomes the address of that page. */
import type { MenuItem } from '@/Header/SiteMenu'
import type { Action, Offer, Page, Site } from '@/types'
import { data } from '.'

const rawPages = async () =>
  (await data.find({ collection: 'pages', sort: 'id', limit: 0, depth: 3 })).docs as unknown as Page[]

const fill = async (value: unknown): Promise<unknown> => {
  const pages = await rawPages()
  const walk = (v: unknown): unknown => {
    if (typeof v === 'string')
      return v.replace(/\bpage:([\w-]+)/g, (_, id: string) => {
        const page = pages.find((p) => p.id === id)
        if (!page) throw new Error(`content: "page:${id}" does not exist`)
        return `/${page.slug}`
      })
    if (Array.isArray(v)) return v.map(walk)
    if (!v || typeof v !== 'object') return v
    return Object.fromEntries(Object.entries(v).map(([k, x]) => [k, walk(x)]))
  }
  return walk(value)
}

const global = async <T>(slug: string) => (await fill(await data.findGlobal({ slug }))) as T

export const getPages = async () => (await fill(await rawPages())) as Page[]
export const getSite = () => global<Site>('site')
export const getMenu = () => global<{ items: MenuItem[]; cta: Action }>('header')
export const getFooter = () => global<{ notice: string }>('footer')
export const getOffer = () => global<Offer>('offer')
export const getUnit = async (id: string) => {
  const unit = (await getSite()).units.find((u) => u.id === id)
  if (!unit) throw new Error(`content/globals/site.json: no unit "${id}"`)
  return unit
}
