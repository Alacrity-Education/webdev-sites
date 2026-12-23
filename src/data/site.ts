/** Typed shortcuts over the JSON reader, for the pages of this site. */
import type { Category, Company, Page, Project } from '@/types'
import { data } from '.'

export const getPages = async () =>
  (await data.find({ collection: 'pages', sort: 'id', limit: 0, depth: 4 }))
    .docs as unknown as Page[]
export const getPage = async (slug: string) => (await getPages()).find((p) => p.slug === slug)
/** In the order of their ids. */
export const getProjects = async () =>
  (await data.find({ collection: 'projects', sort: 'id', limit: 0, depth: 2 }))
    .docs as unknown as Project[]
export const getGlobal = async <T>(slug: string) => (await data.findGlobal({ slug, depth: 3 })) as T
export const getCompany = () => getGlobal<Company>('company')
/** The groups of the architecture portfolio, in the order of the menu. */
export const getCategories = async () =>
  (await getGlobal<{ items: Category[] }>('categories')).items

export const projectHref = (p: Project) => `/proiecte/${p.slug}`
export const pickProjects = (all: Project[], ids: number[]) =>
  ids.map((id) => {
    const p = all.find((x) => x.id === id)
    if (!p) throw new Error(`content: no project ${id}`)
    return p
  })
