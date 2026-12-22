import type { Metadata } from 'next'
import { data } from '@/data'

export const SITE = 'Muzeul de Mineralogie Baia Mare'
export const FULL_NAME = 'Muzeul Județean de Mineralogie „Victor Gorduza” Baia Mare'
export const OFFICIAL = 'https://www.muzeuminbm.ro'
export const PHONES = ['0262 227 517', '0362 804 124']
export const FAX = '0262 227 517'
export const EMAIL = 'muzmin@rdsmail.ro'
export const ADDRESS = 'B-dul Traian nr. 8, 430212 Baia Mare, Maramureș'
export const FACEBOOK = 'https://www.facebook.com/MuzeuMineralogie/'
export const COUNCIL = 'https://www.cjmaramures.ro/'
/** Coordonatele hărții de pe pagina oficială de contact. */
export const MAP = 'https://www.openstreetmap.org/?mlat=47.650579&mlon=23.567232#map=18/47.650579/23.567232'
/** Data la care au fost citite paginile oficiale. */
export const CHECKED = '22 decembrie 2026'
const OG = '/images/1-baritina-rosie-1800.webp'

export const meta = (title: string, description: string, image = OG): Metadata => ({
  title: title.includes('Muzeul') && title.includes('Baia Mare') ? title : `${title} | ${SITE}`,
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
