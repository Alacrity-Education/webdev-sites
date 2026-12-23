import type { Machine, Page } from '@/types'
import { data } from './index'

export const getPages = async (): Promise<Page[]> =>
  (await data.find({ collection: 'pages', depth: 4, limit: 0 })).docs as unknown as Page[]
export const getPage = async (slug: string) => (await getPages()).find((p) => p.slug === slug)
export const getGlobal = async <T>(slug: string) => (await data.findGlobal({ slug, depth: 2 })) as unknown as T
export const getMachines = async (): Promise<Machine[]> =>
  (await data.find({ collection: 'machines', depth: 0, limit: 0, sort: 'order' })).docs as unknown as Machine[]
