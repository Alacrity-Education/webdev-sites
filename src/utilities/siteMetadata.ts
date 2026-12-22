import type { Metadata } from 'next'
import type { Page } from '@/types'

export const SITE_NAME = 'Giani Mobila'
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000').replace(/\/+$/, '')
/** The company's own site, linked from the footer of every page. */
export const OFFICIAL_URL = 'https://www.gianimobila.ro/'

/** "0753 430 168" → "tel:+40753430168" */
export const tel = (phone: string) => `tel:+4${phone.replace(/\D/g, '')}`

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
