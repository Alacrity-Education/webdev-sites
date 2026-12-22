import { data } from '@/data'
import type { Album, Artist, FooterDoc, Gallery, Nav, PageDoc } from './types'

/** src/data is typed for the original CMS collections; these are this site's own. */
const all = async <T>(collection: string): Promise<T[]> => {
  const res = await data.find({
    collection,
    sort: 'slug',
    limit: 0,
    pagination: false,
    depth: 3,
  } as never)
  return res.docs as unknown as T[]
}
const byId = <T extends { id: number }>(docs: T[]) => docs.sort((a, b) => a.id - b.id)

export const getPages = () => all<PageDoc>('pages')
export const getArtists = async () =>
  (await all<Artist>('artists')).sort((a, b) => a.order - b.order)
export const getSoloists = async () => (await getArtists()).filter((a) => a.slug && a.profile)
export const getAlbums = async () => byId(await all<Album>('albums'))
export const getGalleries = async () => byId(await all<Gallery>('galleries'))
export const getNav = () => data.findGlobal({ slug: 'header' } as never) as unknown as Promise<Nav>
export const getFooter = () =>
  data.findGlobal({ slug: 'footer' } as never) as unknown as Promise<FooterDoc>
