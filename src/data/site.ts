/** Typed shortcuts over the JSON reader, for the pages of this site. */
import { cache } from 'react'
import type { Company, Materials, Offer, Page, Photos, ShownPhoto } from '@/types'
import { data } from '.'

export const getGlobal = async <T>(slug: string) => (await data.findGlobal({ slug })) as T
export const getCompany = cache(() => getGlobal<Company>('company'))
export const getOffer = cache(() => getGlobal<Offer>('offer'))
export const getMaterials = cache(() => getGlobal<Materials>('materials'))
const getPhotos = cache(() => getGlobal<Photos>('photos'))

export const getPhoto = async (key: string): Promise<ShownPhoto> => {
  const { base, photos } = await getPhotos()
  const found = photos[key]
  if (!found) throw new Error(`content/globals/photos.json: no photo "${key}"`)
  const { file, ...rest } = found
  return { ...rest, src: base + file }
}

export const getPages = cache(
  async () => (await data.find({ collection: 'pages', sort: 'id', limit: 0 })).docs as unknown as Page[],
)
export const getPage = async (slug: string) => (await getPages()).find((p) => p.slug === slug)
