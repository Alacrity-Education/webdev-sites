/** Typed shortcuts over the JSON reader, for the pages of this site. */
import type { Company, Page, SectionName, Work } from '@/types'
import { data } from '.'

export const SECTIONS: Record<SectionName, { path: string; label: string }> = {
  projects: { path: '/projects', label: 'Projects' },
  products: { path: '/contemporary-products', label: 'Contemporary products' },
  classic: { path: '/classic-restoration', label: 'Classic solid & restoration works' },
}

export const getPages = async () =>
  (await data.find({ collection: 'pages', sort: 'id', limit: 0, depth: 4 })).docs as unknown as Page[]
export const getPage = async (slug: string) => (await getPages()).find((p) => p.slug === slug)
export const getWorks = async (section?: SectionName) =>
  ((await data.find({ collection: 'works', limit: 0 })).docs as unknown as Work[])
    .filter((w) => !section || w.section === section)
    .sort((a, b) => a.order - b.order)
export const workPath = (w: Work) => `${SECTIONS[w.section].path}/${w.slug}`
export const getWork = async (path: string) => (await getWorks()).find((w) => workPath(w) === `/${path}`)
export const getGlobal = async <T>(slug: string) => (await data.findGlobal({ slug })) as T
export const getCompany = () => getGlobal<Company>('company')
