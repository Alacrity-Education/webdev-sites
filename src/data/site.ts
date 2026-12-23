/**
 * Typed shortcuts over the JSON reader. "page:rooms#arak" in any text becomes the address of
 * that page; an unknown page fails the build.
 */
import type { MenuItem } from '@/Header/SiteMenu'
import type { Action, Lang, Page, Site } from '@/types'
import { data } from '.'

const rawPages = async () =>
  (await data.find({ collection: 'pages', sort: 'id', limit: 0, depth: 3 })).docs as unknown as Page[]

export const pathOf = ({ slug, lang }: Pick<Page, 'slug' | 'lang'>) =>
  lang === 'hu' ? `/${slug}` : slug ? `/${lang}/${slug}` : `/${lang}`

const withAddresses = async (value: unknown): Promise<unknown> => {
  const pages = await rawPages()
  const walk = (v: unknown): unknown => {
    if (typeof v === 'string')
      return v.replace(/\bpage:([\w-]+)/g, (_, id: string) => {
        const page = pages.find((p) => p.id === id)
        if (!page) throw new Error(`content: "page:${id}" does not exist`)
        return pathOf(page)
      })
    if (Array.isArray(v)) return v.map(walk)
    if (!v || typeof v !== 'object') return v
    return Object.fromEntries(Object.entries(v).map(([k, x]) => [k, walk(x)]))
  }
  return walk(value)
}

const global = async <T>(slug: string, lang: Lang) =>
  ((await withAddresses(await data.findGlobal({ slug }))) as Record<Lang, T>)[lang]

export const getPages = async (lang: Lang) =>
  ((await withAddresses(await rawPages())) as Page[]).filter((p) => p.lang === lang)
export const getSite = (lang: Lang) => global<Site>('site', lang)
export const getMenu = (lang: Lang) => global<{ items: MenuItem[]; cta: Action }>('header', lang)

/** For every address in one language: the same page in another, or the nearest one. */
export const pairs = async (from: Lang, to: Lang) => {
  const pages = await rawPages()
  const target = (key?: string) => pages.find((p) => p.lang === to && p.key === key)
  return Object.fromEntries(
    pages
      .filter((p) => p.lang === from)
      .map((p) => {
        const same = target(p.key)
        return [pathOf(p), { href: pathOf(same ?? target(p.parent) ?? { slug: '', lang: to }), same: !!same }]
      }),
  )
}
