/** Typed shortcuts over the JSON reader, for the pages of this site. */
import type { Category, Contact, Group, PageBase } from '@/types'
import { data } from '.'

const all = async <T extends { id: number }>(collection: string) =>
  ((await data.find({ collection, limit: 0, depth: 4 })).docs as unknown as T[]).sort((a, b) => a.id - b.id)

export const getGlobal = async <T>(slug: string) => (await data.findGlobal({ slug })) as T
export const getContact = () => getGlobal<Contact>('contact')
export const getGroups = () => all<Group>('groups')
export const getCategories = () => all<Category>('catalog')

export const getPage = async <T extends PageBase>(slug: string) => {
  const page = (await all<PageBase>('pages')).find((p) => p.slug === slug)
  if (!page) throw new Error(`content/pages: no page "${slug}"`)
  return page as T
}
