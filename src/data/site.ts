/** Typed shortcuts over the JSON reader, for the pages of this site. */
import type { Company, Page, PlaceId } from '@/types'
import type { Hours } from '@/utilities/dates'
import { data } from '.'

export const getPages = async () =>
  (await data.find({ collection: 'pages', sort: 'id', limit: 0, depth: 4 })).docs as unknown as Page[]
export const getPage = async (slug: string) => (await getPages()).find((p) => p.slug === slug)
export const getGlobal = async <T>(slug: string) => (await data.findGlobal({ slug })) as T
export const getCompany = () => getGlobal<Company>('company')

/** The shop or the workshop, with its hours in the shape dates.ts reads. */
export const getPlace = async (id: PlaceId) => {
  const { places, holidays } = await getCompany()
  const hours: Hours = { week: places[id].week, special: { periods: holidays } }
  return { ...places[id], hours }
}
