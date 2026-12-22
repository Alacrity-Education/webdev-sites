/** Typed shortcuts over the JSON reader, for the pages of this site. */
import type { Page, Project } from '@/types'
import { data } from '.'

const all = async <T>(collection: string) =>
  (await data.find({ collection, sort: 'id', limit: 0, depth: 4 })).docs as unknown as T[]

export const getPages = () => all<Page>('pages')
export const getPage = async (slug: string) => (await getPages()).find((p) => p.slug === slug)
export const getGlobal = async <T>(slug: string) => (await data.findGlobal({ slug })) as T
/** Newest first. Ids follow the order of the articles on lignaprod.ro. */
export const getProjects = async () =>
  (await all<Project>('projects')).sort((a, b) => b.date.localeCompare(a.date) || b.id - a.id)
