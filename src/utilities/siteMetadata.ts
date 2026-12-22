import type { Metadata } from 'next'
import type { Page } from '@/types'

export const SITE_NAME = 'Centrul de Îngrijire „Alinare Mică”'
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000').replace(/\/+$/, '')
/** The organisation's own site, linked from the footer of every page. */
export const OFFICIAL_URL = 'https://hospicealinaremica.ro/'

export const pageMetadata = (page: Page): Metadata => {
  const path = page.slug === 'home' ? '/' : `/${page.slug}`
  const title = page.slug === 'home' ? (page.meta.title ?? SITE_NAME) : `${page.meta.title ?? page.title} | ${SITE_NAME}`
  const { description } = page.meta
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { type: 'website', siteName: SITE_NAME, locale: 'ro_RO', title, description, url: path, images: ['/og.jpg'] },
  }
}
