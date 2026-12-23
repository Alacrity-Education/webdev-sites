/** Typed shortcuts over the JSON reader, for the pages of this site. */
import type { Contact, Lang, Page } from '@/types'
import { data } from '.'

export const getPages = async (lang?: Lang) =>
  ((await data.find({ collection: 'pages', sort: 'id', limit: 0, depth: 4 })).docs as unknown as Page[]).filter((p) => !lang || p.lang === lang)
export const getPage = async (slug: string) => (await getPages()).find((p) => p.slug === slug)
export const getGlobal = async <G>(slug: string) => (await data.findGlobal({ slug })) as G
export const getContact = () => getGlobal<Contact>('contact')

export const pathOf = (p: Page) => (p.slug === 'home' ? '/' : `/${p.slug}`)
/** Address of the same page in every language that has it. */
export const versionsOf = async (page: Page) =>
  Object.fromEntries((await getPages()).filter((p) => p.key === page.key).map((p) => [p.lang, pathOf(p)])) as Partial<Record<Lang, string>>
