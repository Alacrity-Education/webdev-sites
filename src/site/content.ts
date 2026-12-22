import { cache } from 'react'
import { data } from '@/data'
import type { Nav, PageDoc, Register, Site } from './types'

// src/data reads any file in content/, but its types only know the CMS collections.
type Loose = {
  find: (a: Record<string, unknown>) => Promise<{ docs: unknown[] }>
  findGlobal: (a: Record<string, unknown>) => Promise<unknown>
}
const source = data as unknown as Loose

export const getPages = cache(
  async () => (await source.find({ collection: 'pages', limit: 0, depth: 2 })).docs as PageDoc[],
)
export const getPage = cache(async (slug: string) => (await getPages()).find((p) => p.slug === slug) ?? null)
export const getSite = cache(async () => (await source.findGlobal({ slug: 'site' })) as Site)
export const getNav = cache(async () => (await source.findGlobal({ slug: 'header' })) as Nav)
export const getRegister = cache(async () => (await source.findGlobal({ slug: 'executori' })) as Register)
