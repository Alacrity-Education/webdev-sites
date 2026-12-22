import type { Metadata } from 'next'
import { data } from '@/data'

export const SITE = 'Muzeul de Etnografie Maramureș'
export const FULL_NAME = 'Muzeul Județean de Etnografie și Artă Populară Maramureș'
export const OFFICIAL = 'https://etnografie-maramures.ro'
export const PHONE = '0262 276 895'
export const FAX = '0362 803 860'
export const EMAIL = 'contact@etnografie-maramures.ro'
export const ADDRESS = 'Str. Dealul Florilor nr. 1, Baia Mare'
export const COUNCIL = 'https://www.cjmaramures.ro/'
/** Coordonatele folosite pe harta de pe site-ul oficial. */
export const MAP = 'https://www.openstreetmap.org/?mlat=47.66625&mlon=23.57641#map=17/47.66625/23.57641'
/** Data la care au fost citite paginile oficiale. */
export const CHECKED = '22 decembrie 2026'
const OG = 'https://etnografie-maramures.ro/wp-content/uploads/2025/10/Carbunari-Casa-3-1080x675.jpg'

export const meta = (title: string, description: string, image = OG): Metadata => ({
  title: title === FULL_NAME ? title : `${title} | ${SITE}`,
  description,
  openGraph: { title, description, siteName: SITE, locale: 'ro_RO', type: 'website', images: [image] },
})

/** Titlul și descrierea unei pagini din content/pages/<slug>.json. */
export const pageMeta = async (slug: string) => {
  const page = (await data.find({ collection: 'pages', where: { slug: { equals: slug } } })).docs[0] as unknown as
    | { meta: { title: string; description: string } }
    | undefined
  if (!page) throw new Error(`content/pages: lipsește pagina "${slug}"`)
  return meta(page.meta.title, page.meta.description)
}
