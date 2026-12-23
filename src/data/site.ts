/** Typed shortcuts over the JSON reader, for the pages of this site. */
import { cache } from 'react'
import type { Case, Company, Page } from '@/types'
import { data } from '.'

export const getGlobal = async <T>(slug: string) => (await data.findGlobal({ slug })) as T
export const getCompany = cache(() => getGlobal<Company>('company'))
export const getCases = cache(() => getGlobal<{ base: string; cases: Case[] }>('cases'))

export const getPages = cache(
  async () => (await data.find({ collection: 'pages', sort: 'id', limit: 0 })).docs as unknown as Page[],
)
export const getPage = async (slug: string) => (await getPages()).find((p) => p.slug === slug)
