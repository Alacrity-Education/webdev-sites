/** Typed shortcuts over the JSON reader, for the pages of this site. */
import type { Page, ProjectPage } from '@/types'
import { data } from '.'

export const getPages = async () =>
  (await data.find({ collection: 'pages', sort: 'id', limit: 0, depth: 4 })).docs as unknown as Page[]
export const getPage = async (slug: string) => (await getPages()).find((p) => p.slug === slug)
/** Every work, in the order of the ids: Arad, Pâncota, Sânnicolau Mare. */
export const getProjects = async () => (await getPages()).filter((p): p is ProjectPage => Boolean(p.project))
export const getGlobal = async <T>(slug: string) => (await data.findGlobal({ slug })) as T
