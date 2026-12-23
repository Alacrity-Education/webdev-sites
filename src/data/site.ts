/** Typed shortcuts over the content files. */
import company from '../../content/globals/company.json'
import texts from '../../content/globals/texts.json'
import type { Catalog, CatalogKey, Media } from '@/types'
import { data } from '.'

export { company, texts }
export const getCatalogs = async () => (await data.find({ collection: 'catalog', sort: 'id', limit: 0 })).docs as unknown as Catalog[]
export const getCatalog = async (key: CatalogKey) => (await getCatalogs()).find((c) => c.key === key)!
/** Photos by their name on the firm's site: photo('dv13'). */
export const getPhotos = async () => {
  const all = (await data.find({ collection: 'media', limit: 0 })).docs as unknown as Media[]
  return (name: string) => {
    const m = all.find((d) => d.url.endsWith(`/${name}.jpg`))
    if (!m) throw new Error(`content/media: no photo ${name}`)
    return m
  }
}
