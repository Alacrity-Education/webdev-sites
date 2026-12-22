import type { Metadata } from 'next'
import type { Page } from '@/types'

export const SITE_NAME = 'Misorf'
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000').replace(/\/+$/, '')
/** The company's own site, linked from the footer of every page. */
export const OFFICIAL_URL = 'https://www.misorf.ro/'

/** "0744 709 109" → "tel:+40744709109" */
export const tel = (phone: string) => `tel:+4${phone.replace(/\D/g, '')}`

/** "42 de modele", "10 modele" */
export const count = (n: number) => `${n} ${n % 100 === 0 || n % 100 > 19 ? 'de ' : ''}modele`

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
