/** Typed shortcuts over the JSON reader, for the pages of this site. */
import type { Lang, Page, Range } from '@/types'
import { data } from '.'

export const getPages = async (lang?: Lang) =>
  ((await data.find({ collection: 'pages', sort: 'id', limit: 0, depth: 4 })).docs as unknown as Page[]).filter((p) => !lang || p.lang === lang)
export const getPage = async (lang: Lang, slug = '') => (await getPages(lang)).find((p) => p.slug === slug)
export const getGlobal = async <T>(slug: string) => (await data.findGlobal({ slug })) as T
export const getRanges = async () => (await data.find({ collection: 'catalog', sort: 'order', limit: 0, depth: 4 })).docs as unknown as Range[]

export const pagePath = (p: { lang: Lang; slug: string }) => (p.lang === 'ro' ? `/${p.slug}` : `/en${p.slug && `/${p.slug}`}`)

/** Every address with the same page in the other language, for the language switch. */
export const getTwins = async (): Promise<Record<string, string>> => {
  const pages = await getPages()
  return Object.fromEntries(
    pages.map((p) => {
      const twin = pages.find((t) => t.key === p.key && t.lang !== p.lang)
      if (!twin) throw new Error(`content/pages: "${p.key}" exists only in ${p.lang}`)
      return [pagePath(p), pagePath(twin)]
    }),
  )
}
