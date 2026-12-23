/** Typed shortcuts over the JSON reader, for the pages of this site. */
import type { Lang } from '@/i18n'
import type { Page } from '@/types'
import { data } from '.'

/** English pages have the slug "en" or "en/…" and live in content/pages too. */
export const langOf = (slug: string): Lang => (/^en(\/|$)/.test(slug) ? 'en' : 'ro')
export const getPages = async () =>
  (await data.find({ collection: 'pages', sort: 'id', limit: 0, depth: 4 })).docs as unknown as Page[]
export const getPage = async (slug: string) => (await getPages()).find((p) => p.slug === slug)
export const getGlobal = async <T>(slug: string) => (await data.findGlobal({ slug })) as T
