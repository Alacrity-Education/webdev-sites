/** Typed shortcuts over the JSON reader, for the pages of this site. */
import type { Category, Company, Page, Project } from '@/types'
import { data } from '.'

export const getPages = async () =>
  (await data.find({ collection: 'pages', sort: 'id', limit: 0, depth: 4 })).docs as unknown as Page[]
export const getPage = async (slug: string) => (await getPages()).find((p) => p.slug === slug)
/** In the order of their ids, which is the order on the pages. */
export const getProjects = async () =>
  (await data.find({ collection: 'projects', sort: 'id', limit: 0, depth: 2 })).docs as unknown as Project[]
export const getGlobal = async <T>(slug: string) => (await data.findGlobal({ slug })) as T
export const getCompany = () => getGlobal<Company>('company')
export const getCategories = async () => (await getGlobal<{ items: Category[] }>('categories')).items

export const projectHref = (p: Project) => `/proiecte/${p.slug}`
export const categoryHref = (c: Category) => `/proiecte#${c.slug}`
export const hasPage = (p: Project) => !!p.images?.length
