import { data } from '@/data'
import type { EventDoc, FooterDoc, Nav, PageDoc, Place, Section } from './types'

/** src/data is typed for the original CMS collections; these are this site's own. */
const all = async <T>(collection: string, sort: string): Promise<T[]> => {
  const res = await data.find({ collection, sort, limit: 0, pagination: false } as never)
  return res.docs as unknown as T[]
}
export const getPlaces = async () =>
  (await all<Place>('places', 'slug')).sort((a, b) => a.order - b.order)
export const getSections = async () =>
  (await all<Section>('sections', 'slug')).sort((a, b) => a.order - b.order)
export const getEvents = () => all<EventDoc>('events', '-start')
export const getPages = () => all<PageDoc>('pages', 'slug')
export const getNav = () => data.findGlobal({ slug: 'header' } as never) as unknown as Promise<Nav>
export const getFooter = () =>
  data.findGlobal({ slug: 'footer' } as never) as unknown as Promise<FooterDoc>
