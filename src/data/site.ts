/** Typed shortcuts over the JSON reader, for the pages of this site. */
import type { Company, Group, Lang, Media, Page, Project } from '@/types'
import { data } from '.'

const all = async <T>(collection: string) =>
  (await data.find({ collection, sort: 'id', limit: 0, depth: 4 })).docs as unknown as T[]

export const getPages = async (lang?: Lang) =>
  (await all<Page>('pages')).filter((p) => !lang || p.lang === lang)
export const getPage = async (lang: Lang, slug: string) =>
  (await getPages(lang)).find((p) => p.slug === slug)
export const getGlobal = async <T>(slug: string) =>
  (await data.findGlobal({ slug, depth: 3 })) as T
export const getCompany = () => getGlobal<Company>('company')
export const getGroups = async () => (await getGlobal<{ items: Group[] }>('groups')).items
/** In the order of the groups, then as written in the files. */
export const getProjects = async () => {
  const [groups, list] = await Promise.all([getGroups(), all<Project>('projects')])
  const at = (p: Project) => groups.findIndex((g) => g.id === p.group)
  return list.sort((a, b) => at(a) - at(b) || a.order - b.order)
}
export const getMedia = () => all<Media>('media')
export const href = (p: Page) =>
  p.lang === 'en' ? `/en/${p.slug}`.replace(/\/$/, '') : `/${p.slug}`
export const projectHref = (p: Project, lang: Lang) =>
  p.slug && (lang === 'en' ? `/en/projects/${p.slug.en}` : `/proiecte/${p.slug.ro}`)
