import type { Metadata } from 'next'
import type { Page } from '@/types'

export const SITE_NAME = 'Water Health'
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000').replace(/\/+$/, '')
/** The company's own site, linked from the footer of every page. */
export const OFFICIAL_URL = 'https://waterhealth.ro/'

const share = {
  ro: { url: '/og-bazine.jpg', width: 1200, height: 630, alt: 'Sigla Water Health și desenul a trei bazine de epurare' },
  en: { url: '/og-bazine.jpg', width: 1200, height: 630, alt: 'The Water Health logo and a drawing of three treatment basins' },
}

export const baseMetadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: SITE_NAME,
  // An unofficial prototype under a real company's name: never indexed.
  robots: { index: false, follow: false },
  icons: { icon: [{ url: '/favicon.svg', type: 'image/svg+xml' }] },
  openGraph: { type: 'website', siteName: SITE_NAME, images: [share.ro] },
  twitter: { card: 'summary_large_image' },
}

export const pageMetadata = (page: Page): Metadata => {
  const { lang, slug, other, meta } = page
  const title = meta.title ?? `${page.title} | ${SITE_NAME}`
  return {
    title,
    description: meta.description,
    alternates: { canonical: slug, languages: { [lang]: slug, [lang === 'ro' ? 'en' : 'ro']: other } },
    openGraph: { type: 'website', siteName: SITE_NAME, locale: lang === 'ro' ? 'ro_RO' : 'en_GB', title, description: meta.description, url: slug, images: [share[lang]] },
  }
}
