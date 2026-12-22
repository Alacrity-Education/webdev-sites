import type { Metadata } from 'next'
import type { Page } from '@/types'

export const SITE_NAME = 'Olhib Bazalt'
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000').replace(/\/+$/, '')
/** The company's own site, linked from the footer of every page. */
export const OFFICIAL_URL = 'https://www.olhib.ro/ro/'

/** "0748 132 868" → "tel:+40748132868" */
export const tel = (phone: string) => `tel:+4${phone.replace(/\D/g, '')}`

/** An e-mail that already asks for what an offer depends on. */
export const offerMail = (email: string) =>
  `mailto:${email}?subject=${encodeURIComponent('Cerere de ofertă')}&body=${encodeURIComponent(
    'Produs și dimensiune:\r\nCantitate:\r\nLocalitate:\r\nNume și telefon:\r\n',
  )}`

export const pageMetadata = (page: Page): Metadata => {
  const home = page.slug === 'home'
  const path = home ? '/' : `/${page.slug}`
  const title = home ? page.meta.title! : `${page.meta.title ?? page.title} | ${SITE_NAME}`
  const { description } = page.meta
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { type: 'website', siteName: SITE_NAME, locale: 'ro_RO', title, description, url: path, images: ['/og.jpg'] },
  }
}
