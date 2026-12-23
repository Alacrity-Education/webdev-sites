/** Typed shortcuts over the JSON reader, for the pages of this site. */
import { cache } from 'react'
import type { MenuItem, MenuLink } from '@/Header/SiteMenu'
import { type Lang, LANGS } from '@/i18n'
import type { Firm, Page } from '@/types'
import { data } from '.'

export const getGlobal = async <T>(slug: string) => (await data.findGlobal({ slug })) as T
export const getFirm = cache(() => getGlobal<Firm>('firm'))
export const getNav = async (lang: Lang) => (await getGlobal<Record<Lang, { items: MenuItem[]; cta: MenuLink }>>('header'))[lang]

const getAll = cache(async () => (await data.find({ collection: 'pages', sort: 'id', limit: 0 })).docs as unknown as Page[])
export const getPages = async (lang: Lang) => (await getAll()).filter((p) => p.lang === lang)
export const getPage = async (lang: Lang, slug: string) => (await getPages(lang)).find((p) => p.slug === slug)

export const pathOf = ({ lang, slug }: Pick<Page, 'lang' | 'slug'>) =>
  `/${[lang !== 'ro' && lang, slug !== 'home' && slug].filter(Boolean).join('/')}`

export type Translations = Record<string, Record<Lang, string>>

/** For every address of the site, the same page in each language. */
export const getTranslations = cache(async (): Promise<Translations> => {
  const all = await getAll()
  return Object.fromEntries(
    all.map((p) => [
      pathOf(p),
      Object.fromEntries(
        LANGS.map((lang) => {
          const twin = all.find((q) => q.key === p.key && q.lang === lang)
          if (!twin) throw new Error(`content/pages: "${p.key}" has no page in "${lang}"`)
          return [lang, pathOf(twin)]
        }),
      ) as Record<Lang, string>,
    ]),
  )
})
