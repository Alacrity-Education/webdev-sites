/** Typed shortcuts over the JSON reader, for the pages of this site. */
import type { Company, Model, Page } from '@/types'
import { data } from '.'

export const getPages = async () =>
  (await data.find({ collection: 'pages', sort: 'id', limit: 0, depth: 4 })).docs as unknown as Page[]
export const getPage = async (slug: string) => (await getPages()).find((p) => p.slug === slug)
export const getModels = async () =>
  (await data.find({ collection: 'models', sort: 'id', limit: 0 })).docs as unknown as Model[]
export const getGlobal = async <T>(slug: string) => (await data.findGlobal({ slug })) as T
export const getCompany = () => getGlobal<Company>('company')

export const modelPath = (m: Pick<Model, 'stone' | 'slug'>) => `/produse/${m.stone}/${m.slug}`
