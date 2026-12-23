/** Typed shortcuts over the JSON reader, for the pages of this site. */
import { cache } from 'react'
import type { Category, Contact, Page } from '@/types'
import { data } from '.'

export const getPages = cache(
  async () => (await data.find({ collection: 'pages', sort: 'id', limit: 0, depth: 3 })).docs as unknown as Page[],
)
export const getPage = async (slug: string) => (await getPages()).find((p) => p.slug === slug)
export const getGlobal = async <T>(slug: string) => (await data.findGlobal({ slug })) as T
export const getContact = cache(() => getGlobal<Contact>('contact'))

export const getCategories = cache(
  async () => (await data.find({ collection: 'products', sort: 'id', limit: 0, depth: 2 })).docs as unknown as Category[],
)
export const getCategory = async (slug: string) => (await getCategories()).find((c) => c.slug === slug)
export const categoryHref = (c: { slug: string }) => `/produse/${c.slug}`
export const productHref = (c: { slug: string }, p: { slug: string }) => `/produse/${c.slug}/${p.slug}`
