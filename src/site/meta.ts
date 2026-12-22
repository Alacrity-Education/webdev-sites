import type { Metadata } from 'next'
import { data } from '@/data'

export const SITE = 'Castelul Corvinilor'
export const FULL_NAME = 'Muzeul Castelul Corvinilor'
export const OFFICIAL = 'https://www.castelulcorvinilor.ro'
export const PHONE = '+40 786 048 718'
export const EMAIL = 'contact@castelulcorvinilor.ro'
export const ADDRESS = 'Strada Castelului 1-3, Hunedoara 331141'
export const TICKETS = 'https://easy2visit.com/ro/castelul-corvinilor/'
export const MAPS = 'https://www.google.com/maps/search/?api=1&query=Castelul+Corvinilor%2C+Hunedoara'
export const FACEBOOK = 'https://www.facebook.com/Muzeul-Castelul-Corvinilor-Pagina-Oficiala-177579235652116/'
export const TRIPADVISOR =
  'https://www.tripadvisor.com/Attraction_Review-g675106-d2850719-Reviews-Muzeul_Castelul_Corvinilor-Hunedoara_Hunedoara_County_Western_Romania_Transylvani.html'
/** Data la care au fost citite paginile oficiale. */
export const CHECKED = '22 decembrie 2026'
const OG = 'https://www.castelulcorvinilor.ro/wp-content/uploads/2016/05/home-wine-slide-1.jpg'

export const meta = (title: string, description: string): Metadata => ({
  title: title.startsWith(SITE) ? title : `${title} | ${SITE}`,
  description,
  openGraph: { title, description, siteName: SITE, locale: 'ro_RO', type: 'website', images: [OG] },
})

/** Titlul și descrierea unei pagini din content/pages/<slug>.json. */
export const pageMeta = async (slug: string) => {
  const page = (await data.find({ collection: 'pages', where: { slug: { equals: slug } } })).docs[0] as unknown as
    | { meta: { title: string; description: string } }
    | undefined
  if (!page) throw new Error(`content/pages: lipsește pagina "${slug}"`)
  return meta(page.meta.title, page.meta.description)
}
