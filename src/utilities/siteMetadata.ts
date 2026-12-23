import type { Metadata } from 'next'

export const SITE_NAME = 'MobiRomantik'
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000').replace(/\/+$/, '')
/** The company's own site, linked from the footer of every page. */
export const OFFICIAL_URL = 'https://mobiromantik.ro/'
/** Where the firm keeps the full gallery of a work. */
export const galleryUrl = (id: number) => `${OFFICIAL_URL}galerie-foto.php?p=${id}`

/** "+40 745 529 256" → "tel:+40745529256" */
export const tel = (phone: string) => `tel:${phone.replace(/[^\d+]/g, '')}`

export const metadataFor = (path: string, name: string, description: string): Metadata => {
  const title = path === '/' ? name : `${name} | ${SITE_NAME}`
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { type: 'website', siteName: SITE_NAME, locale: 'en_GB', title, description, url: path, images: ['/og.jpg'] },
  }
}
