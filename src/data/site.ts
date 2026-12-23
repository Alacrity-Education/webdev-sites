/** Typed shortcuts over the JSON reader, for the pages of this site. */
import type { Lang, Page, Site } from '@/types'
import { data } from '.'

export const LANGS: Lang[] = ['ro', 'en', 'it']

export const getPages = async () =>
  (await data.find({ collection: 'pages', sort: 'id', limit: 0, depth: 6 })).docs as unknown as Page[]
export const getSite = async (lang: Lang) => (await data.findGlobal({ slug: `site-${lang}` })) as unknown as Site

export const pathOf = (page: Pick<Page, 'slug'>) => (page.slug === 'home' ? '/' : `/${page.slug}`)
export const getPage = async (path: string) => (await getPages()).find((p) => pathOf(p) === path)

/** Every page with its address in each language, for the language switch. */
export const getAddresses = async (): Promise<Record<Lang, string>[]> => {
  const pages = await getPages()
  return pages
    .filter((p) => p.lang === 'ro')
    .map((p) => {
      const of = (lang: Lang) => {
        const same = pages.find((q) => q.lang === lang && q.key === p.key)
        if (!same) throw new Error(`content/pages: "${p.key}" is missing in "${lang}"`)
        return pathOf(same)
      }
      return { ro: of('ro'), en: of('en'), it: of('it') }
    })
}
