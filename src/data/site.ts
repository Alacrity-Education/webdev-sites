/**
 * Typed shortcuts over the JSON reader, for the pages of this site.
 *
 * - An object with only the keys "en", "ro" is one text in two languages; the reader keeps the one asked for.
 * - "@contact" in an address (`"href": "@products#resolvers"`, `[text](@quality)`) is the page with that key in src/i18n.ts,
 *   in the same language. An unknown key stops the build.
 * - {{contact.phone}} in a text is that value from company.json. An unknown name stops the build.
 */
import { cache } from 'react'
import type { MenuItem } from '@/Header/SiteMenu'
import { type Lang, LANGS, type PageKey, pathOf, ROUTES } from '@/i18n'
import type { Company, Page, Products } from '@/types'
import { data } from '.'

type Dict = Record<string, unknown>

const isText = (v: Dict) => {
  const keys = Object.keys(v)
  return keys.length > 0 && keys.every((k) => (LANGS as readonly string[]).includes(k))
}
const address = (href: string, lang: Lang) => {
  const [key, id] = href.slice(1).split('#') as [PageKey, string?]
  if (!(key in ROUTES)) throw new Error(`content: there is no page "@${key}"`)
  return pathOf(key, lang) + (id ? `#${id}` : '')
}

const localise = <T>(value: unknown, lang: Lang, facts?: unknown): T => {
  if (typeof value === 'string')
    return value
      .replace(/^@[\w]+(#[\w-]+)?$/, (m) => address(m, lang))
      .replace(/\]\((@[\w]+(?:#[\w-]+)?)\)/g, (_, m: string) => `](${address(m, lang)})`)
      .replace(/\{\{([\w.]+)\}\}/g, (all: string, path: string) => {
        if (!facts) return all
        const found = path.split('.').reduce<unknown>((o, k) => (o as Dict | undefined)?.[k], facts)
        if (typeof found !== 'string') throw new Error(`content: no text for {{${path}}} in globals/company.json`)
        return found
      }) as T
  if (Array.isArray(value)) return value.map((v) => localise(v, lang, facts)) as T
  if (value && typeof value === 'object') {
    if (isText(value as Dict)) return localise((value as Dict)[lang], lang, facts)
    return Object.fromEntries(Object.entries(value).map(([k, v]) => [k, localise(v, lang, facts)])) as T
  }
  return value as T
}

export const getCompany = cache(async (lang: Lang) => {
  const company = localise<Company>(await data.findGlobal({ slug: 'company' }), lang)
  return localise<Company>(company, lang, company)
})

const getGlobal = async <T>(slug: string, lang: Lang) => localise<T>(await data.findGlobal({ slug }), lang, await getCompany(lang))
export const getNav = (lang: Lang) => getGlobal<{ items: MenuItem[] }>('header', lang)
export const getFooter = (lang: Lang) => getGlobal<{ official: { label: string; href: string }[]; notice: string }>('footer', lang)
export const getProducts = (lang: Lang) => getGlobal<Products>('products', lang)

export const getPages = cache(async (lang: Lang) => {
  const { docs } = await data.find({ collection: 'pages', sort: 'id', limit: 0, depth: 4 })
  const company = await getCompany(lang)
  return docs.map((d) => localise<Page>(d, lang, company))
})
