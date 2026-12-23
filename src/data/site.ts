/** Typed shortcuts over the JSON reader, for the pages of this site. */
import { cache } from 'react'
import { CATALOG, categoryPath, productsPath } from '@/catalog'
import type { MenuItem } from '@/Header/SiteMenu'
import type { Lang } from '@/i18n'
import type { Contact, Page } from '@/types'
import { data } from '.'

export const getGlobal = async <T>(slug: string) => (await data.findGlobal({ slug })) as T
export const getContact = cache(() => getGlobal<Contact>('contact'))
export const getNav = async (lang: Lang) => (await getGlobal<Record<Lang, { items: MenuItem[] }>>('header'))[lang]

const getAll = cache(async () => (await data.find({ collection: 'pages', sort: 'id', limit: 0 })).docs as unknown as Page[])
export const getPages = async (lang: Lang) => (await getAll()).filter((p) => p.lang === lang)
export const getPage = async (lang: Lang, slug: string) => (await getPages(lang)).find((p) => p.slug === slug)

export const pathOf = ({ lang, slug }: Pick<Page, 'lang' | 'slug'>) =>
  `/${[lang === 'de' && 'de', slug !== 'home' && slug].filter(Boolean).join('/')}`

/** Every address with the same page in the other language. A category without a twin leads to the list of products. */
export const getPairs = cache(async () => {
  const all = await getAll()
  const pairs: Record<string, string> = {}
  for (const p of all) {
    const twin = all.find((q) => q.key === p.key && q.lang !== p.lang)
    if (!twin) throw new Error(`content/pages: "${p.key}" exists only in "${p.lang}"`)
    pairs[pathOf(p)] = pathOf(twin)
  }
  for (const [lang, other] of [['ro', 'de'], ['de', 'ro']] as [Lang, Lang][])
    for (const c of CATALOG[lang]) {
      const twin = CATALOG[other].find((d) => d.key === c.key)
      pairs[categoryPath(lang, c)] = twin ? categoryPath(other, twin) : productsPath(other)
    }
  return pairs
})
