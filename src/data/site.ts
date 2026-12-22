/**
 * Typed shortcuts over the JSON reader. "page:services#conferinte" becomes the address of that page, and
 * "{checked}" becomes the day in content/globals/site.json on which the official pages were read.
 */
import type { MenuItem } from '@/Header/SiteMenu'
import { day } from '@/i18n'
import type { Action, Page, Rates, Site } from '@/types'
import { data } from '.'

const rawPages = async () =>
  (await data.find({ collection: 'pages', sort: 'id', limit: 0, depth: 3 })).docs as unknown as Page[]

const fill = async (value: unknown): Promise<unknown> => {
  const pages = await rawPages()
  const { checked } = (await data.findGlobal({ slug: 'site' })) as { checked: string }
  const walk = (v: unknown): unknown => {
    if (typeof v === 'string')
      return v.replaceAll('{checked}', day(checked)).replace(/\bpage:([\w-]+)/g, (_, id: string) => {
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
export const getFooter = () => global<{ notice: string; pages: Action[]; official: Action[] }>('footer')
export const getRates = () => global<Rates>('rates')
