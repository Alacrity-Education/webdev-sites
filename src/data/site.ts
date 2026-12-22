/** Typed shortcuts over the JSON reader, for the pages of this site. */
import type { Company, Page, Project } from '@/types'
import { data } from '.'

export const getPages = async () =>
  (await data.find({ collection: 'pages', sort: 'id', limit: 0, depth: 4 })).docs as unknown as Page[]
export const getPage = async (slug: string) => (await getPages()).find((p) => p.slug === slug)
/** In the order of their ids, which is the order on the pages. */
export const getProjects = async () =>
  (await data.find({ collection: 'projects', sort: 'id', limit: 0, depth: 2 })).docs as unknown as Project[]
export const getGlobal = async <T>(slug: string) => (await data.findGlobal({ slug })) as T
export const getCompany = () => getGlobal<Company>('company')

export const projectHref = (p: Project) => `/proiecte/${p.slug}`

/** The groups of the portfolio, as in the menu. `in` picks the projects of a group. */
export const KINDS = [
  { label: 'Arhitectură', href: '/proiecte/arhitectura', in: (p: Project) => p.kind === 'arhitectura' },
  { label: 'Design interior', href: '/proiecte/design-interior', in: (p: Project) => p.kind === 'design-interior' },
  { label: 'Concursuri', href: '/proiecte/concursuri', in: (p: Project) => p.kind === 'concursuri' },
]
export const CATEGORIES = [
  { label: 'Locuințe', slug: 'locuinte' },
  { label: 'Industrial', slug: 'industrial' },
  { label: 'Conversii și revitalizări', slug: 'conversii-revitalizari' },
  { label: 'Rezidențial', slug: 'rezidential' },
  { label: 'Public', slug: 'public' },
  { label: 'Birouri', slug: 'birouri' },
].map(({ label, slug }) => ({
  label,
  href: `/proiecte/arhitectura/${slug}`,
  in: (p: Project) => p.kind === 'arhitectura' && p.categories.includes(slug),
}))
