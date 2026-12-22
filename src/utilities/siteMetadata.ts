import type { Metadata } from 'next'
import type { Lang, Page } from '@/types'

export const SITE_NAME = 'Logos Consult'
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000').replace(/\/+$/, '')
/** The practice's own site, linked from the footer of every page. */
export const OFFICIAL_URL = 'https://logos-consult.ro/'

export const baseMetadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: SITE_NAME,
  // An unofficial prototype under a real firm's name: never indexed.
  robots: { index: false, follow: false },
  icons: { icon: [{ url: '/favicon.svg', type: 'image/svg+xml' }] },
  twitter: { card: 'summary_large_image' },
}

export const pageMetadata = (page: Page, lang: Lang = 'ro'): Metadata => {
  const path = page.slug === 'home' ? '/' : `/${page.slug}`
  const title = page.meta.title ?? `${page.title} | ${SITE_NAME}`
  const { description } = page.meta
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { type: 'website', siteName: SITE_NAME, locale: lang === 'en' ? 'en_GB' : 'ro_RO', title, description, url: path, images: ['/og.jpg'] },
  }
}
