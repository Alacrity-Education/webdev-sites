/** Typed shortcuts over the JSON reader, for the pages of this site. */
import type { Page, Potato, Sale } from '@/types'
import { data } from '.'

export const getPages = async () =>
  (await data.find({ collection: 'pages', sort: 'id', limit: 0, depth: 4 })).docs as unknown as Page[]
export const getPage = async (slug: string) => (await getPages()).find((p) => p.slug === slug)
export const getGlobal = async <T>(slug: string) => (await data.findGlobal({ slug })) as T

/** The potato varieties, used by the Cartofi page and by the lists on the home page. */
export const getPotatoes = () => getGlobal<{ varieties: Potato[] }>('cartofi').then((g) => g.varieties)
/** When and how each crop is sold: the table on Vânzări, the home page and the crop pages. */
export const getSales = () => getGlobal<{ rows: Sale[] }>('vanzari').then((g) => g.rows)
