/**
 * Typed shortcuts over the JSON reader. Everything they return is in one language already:
 * { "ro": "...", "en": "..." } becomes the text, "page:rates#tarife" becomes the address of that page, and
 * "{checked}" becomes the day in content/globals/site.json on which the official pages were read.
 */
import type { MenuItem } from '@/Header/SiteMenu'
import { day } from '@/i18n'
import type { Action, L, Lang, Offer, Page, Site } from '@/types'
import { data } from '.'

type RawPage = { id: string; slug: L }

const rawPages = async () =>
  (await data.find({ collection: 'pages', sort: 'id', limit: 0, depth: 3 })).docs as unknown as RawPage[]

export const pathOf = (page: { slug: L }, lang: Lang) => {
  const slug = page.slug[lang] ?? ''
  return lang === 'ro' ? `/${slug}` : slug ? `/${lang}/${slug}` : `/${lang}`
}

const isText = (v: object): v is L => 'ro' in v && Object.keys(v).every((k) => k === 'ro' || k === 'en')

const localize = async (value: unknown, lang: Lang): Promise<unknown> => {
  const pages = await rawPages()
  const { checked } = (await data.findGlobal({ slug: 'site' })) as { checked: string }
  const walk = (v: unknown): unknown => {
    if (typeof v === 'string')
      return v.replaceAll('{checked}', day(checked, lang)).replace(/\bpage:([\w-]+)/g, (_, id: string) => {
        const page = pages.find((p) => p.id === id)
        if (!page) throw new Error(`content: "page:${id}" does not exist`)
        return pathOf(page, lang)
      })
    if (Array.isArray(v)) return v.map(walk)
    if (!v || typeof v !== 'object') return v
    if (isText(v)) {
      if (v[lang] === undefined) throw new Error(`content: no "${lang}" text for ${JSON.stringify(v).slice(0, 120)}`)
      return walk(v[lang])
    }
    return Object.fromEntries(Object.entries(v).map(([k, x]) => [k, walk(x)]))
  }
  return walk(value)
}

const global = async <T>(slug: string, lang: Lang) => (await localize(await data.findGlobal({ slug }), lang)) as T

export const getPages = async (lang: Lang) => (await localize(await rawPages(), lang)) as Page[]
export const getSite = (lang: Lang) => global<Site>('site', lang)
export const getOffer = (lang: Lang) => global<Offer>('offer', lang)
export const getMenu = (lang: Lang) => global<{ items: MenuItem[]; cta: Action }>('header', lang)
export const getFooter = (lang: Lang) => global<{ notice: string; legal: Action[] }>('footer', lang)

/** Every address in one language, with the same page in the other. */
export const pairs = async (from: Lang, to: Lang) =>
  Object.fromEntries((await rawPages()).map((p) => [pathOf(p, from), pathOf(p, to)]))
