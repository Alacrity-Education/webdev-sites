import type { Metadata } from 'next'
import { data } from '@/data'

export const SITE = 'Muzeul Județean Vâlcea'
export const FULL_NAME = 'Muzeul Județean „Aurelian Sacerdoțeanu” Vâlcea'
export const OFFICIAL = 'https://muzee-valcea.ro'
export const PHONE = '0350 401 898'
export const EMAIL = 'muzeuljudeteanvalcea@gmail.com'
export const FACEBOOK = 'https://www.facebook.com/people/Muzeul-Judetean-Aurelian-Sacerdoteanu/100067335731601/'
/** Data la care au fost citite paginile oficiale. */
export const CHECKED = '22 decembrie 2026'
const OG = 'https://muzee-valcea.ro/galerie/maldaresti/5.jpg'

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
