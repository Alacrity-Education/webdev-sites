import type { Metadata } from 'next'
import type { Page } from '@/types'

export const SITE_NAME = 'Divers Util Service'
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000').replace(/\/+$/, '')
/** The company's own site, linked from the footer of every page. */
export const OFFICIAL_URL = 'http://www.diversutilservice.ro/'

const IMAGE_ALT = {
  ro: 'Divers Util Service: inel de role de rulment, una roșie',
  en: 'Divers Util Service: ring of bearing rollers, one of them red',
}

/** Defaults for every page. */
export const baseMetadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: SITE_NAME,
  // An unofficial prototype under a real company's name: never indexed.
  robots: { index: false, follow: false },
  icons: { icon: [{ url: '/favicon.svg', type: 'image/svg+xml' }] },
}

export const pageMetadata = (page: Page): Metadata => {
  const home = page.slug === '' || page.slug === 'en'
  const title = home ? (page.meta.title ?? SITE_NAME) : `${page.meta.title ?? page.title} | ${SITE_NAME}`
  const { description } = page.meta
  const url = `/${page.slug}`
  return {
    title,
    description,
    alternates: { canonical: url, languages: { [page.lang]: url, [page.lang === 'ro' ? 'en' : 'ro']: page.other } },
    openGraph: {
      type: 'website',
      siteName: SITE_NAME,
      locale: page.lang === 'ro' ? 'ro_RO' : 'en_GB',
      title,
      description,
      url,
      images: [{ url: '/images/distribuire.png', width: 1200, height: 630, alt: IMAGE_ALT[page.lang] }],
    },
    twitter: { card: 'summary_large_image' },
  }
}
