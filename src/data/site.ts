/** Typed shortcuts over the JSON reader, for the pages of this site. */
import { cache } from 'react'
import type { MenuItem, MenuLink } from '@/Header/SiteMenu'
import type { Lang } from '@/i18n'
import type { Firm, Page } from '@/types'
import { data } from '.'

export const getGlobal = async <T>(slug: string) => (await data.findGlobal({ slug })) as T
export const getFirm = cache(() => getGlobal<Firm>('firm'))
export const getNav = async (lang: Lang) => (await getGlobal<Record<Lang, { items: MenuItem[]; cta: MenuLink }>>('header'))[lang]

const getAll = cache(async () => (await data.find({ collection: 'pages', sort: 'id', limit: 0 })).docs as unknown as Page[])
export const getPages = async (lang: Lang) => (await getAll()).filter((p) => p.lang === lang)
export const getPage = async (lang: Lang, slug: string) => (await getPages(lang)).find((p) => p.slug === slug)

export const pathOf = ({ lang, slug }: Pick<Page, 'lang' | 'slug'>) =>
  `/${[lang === 'en' && 'en', slug !== 'home' && slug].filter(Boolean).join('/')}`

/** Address of the same page in the other language. Pages without a translation are missing here. */
export const getPairs = cache(async () => {
  const all = await getAll()
  const pairs: Record<string, string> = {}
  for (const p of all) {
    const twin = all.find((q) => q.key === p.key && q.lang !== p.lang)
    if (twin) pairs[pathOf(p)] = pathOf(twin)
    else if (p.lang === 'en') throw new Error(`content/pages: "${p.key}" exists only in English`)
  }
  return pairs
})
