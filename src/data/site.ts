/** Typed shortcuts over the JSON reader, for the pages of this site. */
import type { MenuItem } from '@/components/SiteMenu'
import type { Company, Key, Lang, Page, Range } from '@/types'
import { data } from '.'

export type Nav = { items: MenuItem[] }

const all = async () =>
  (await data.find({ collection: 'pages', sort: 'id', limit: 0, depth: 4 })).docs as unknown as Page[]
export const getPages = async (lang: Lang) => (await all()).filter((p) => p.lang === lang)
export const getPage = async (lang: Lang, slug: string) => (await getPages(lang)).find((p) => p.slug === slug)
/** Address of one page in every language. */
export const getAddresses = async (key: Key) =>
  Object.fromEntries((await all()).filter((p) => p.key === key).map((p) => [p.lang, `/${p.slug}`])) as Record<Lang, string>
export const getNav = async (lang: Lang) => (await data.findGlobal({ slug: `nav-${lang}` })) as Nav
export const getCompany = async () => (await data.findGlobal({ slug: 'company' })) as Company
/** Every product, in the order of the company's own pages. */
export const getRange = async () => ((await data.findGlobal({ slug: 'products' })) as { families: Range[] }).families
