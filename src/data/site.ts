/**
 * Typed shortcuts over the JSON reader, for the pages of this site.
 *
 * - An object with only the keys "ro", "hu", "en" is one text in three languages; the reader keeps the one asked for.
 * - "@contact" in an address (`"href": "@contact#sovata"`, `[text](@tests)`) is the page with that key in src/i18n.ts,
 *   in the same language. An unknown key stops the build.
 * - {{contact.phone}} in a text is that value from lab.json. An unknown name stops the build.
 */
import { cache } from 'react'
import type { MenuItem } from '@/Header/SiteMenu'
import { type Lang, LANGS, type PageKey, pathOf, ROUTES } from '@/i18n'
import type { Lab, Page, Tests } from '@/types'
import { tel } from '@/utilities/phone'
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
        if (typeof found !== 'string') throw new Error(`content: no text for {{${path}}} in globals/lab.json`)
        return found
      }) as T
  if (Array.isArray(value)) return value.map((v) => localise(v, lang, facts)) as T
  if (value && typeof value === 'object') {
    if (isText(value as Dict)) return localise((value as Dict)[lang], lang, facts)
    return Object.fromEntries(Object.entries(value).map(([k, v]) => [k, localise(v, lang, facts)])) as T
  }
  return value as T
}

const facts = cache(async (lang: Lang) => {
  const lab = localise<Lab>(await data.findGlobal({ slug: 'lab' }), lang)
  const all = { ...lab, contact: { ...lab.contact, tel: tel(lab.contact.phone).slice(4), mobileTel: tel(lab.contact.mobile).slice(4) } }
  return localise<typeof all>(all, lang, all)
})
export const getLab: (lang: Lang) => Promise<Lab> = facts

const getGlobal = async <T>(slug: string, lang: Lang) => localise<T>(await data.findGlobal({ slug }), lang, await facts(lang))
export const getNav = (lang: Lang) => getGlobal<{ items: MenuItem[] }>('header', lang)
export const getFooter = (lang: Lang) => getGlobal<{ legal: { label: string; href: string }[]; notice: string }>('footer', lang)
/** Not localised: the list needs the Romanian name beside the translated one. Group names are. */
export const getTests = async (lang: Lang): Promise<Tests> => {
  const t = (await data.findGlobal({ slug: 'tests' })) as { example: unknown; groups: { id: string; name: unknown; tests: Tests['groups'][number]['tests'] }[] }
  return { example: localise(t.example, lang), groups: t.groups.map((g) => ({ ...g, name: localise<string>(g.name, lang) })) }
}

/** The pages that exist in this language. */
export const getPages = cache(async (lang: Lang) => {
  const docs = (await data.find({ collection: 'pages', sort: 'id', limit: 0, depth: 4 })).docs as { key: PageKey }[]
  const f = await facts(lang)
  return docs.filter((d) => lang in ROUTES[d.key]).map((d) => localise<Page>(d, lang, f))
})
