import type { Metadata } from 'next'
import type { Page } from '@/types'

export const SITE_NAME = 'Davidson'
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000').replace(/\/+$/, '')
/** The company's own site, linked from the footer of every page. */
export const OFFICIAL_URL = 'https://davidson.ro/'

/** Defaults for every page. */
export const baseMetadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: SITE_NAME,
  // An unofficial prototype under a real company's name: never indexed.
  robots: { index: false, follow: false },
  icons: { icon: [{ url: '/favicon.svg', type: 'image/svg+xml' }] },
}

export const pageMetadata = (page: Page): Metadata => {
  const home = page.slug === 'home' || page.slug === 'en'
  const path = page.slug === 'home' ? '/' : `/${page.slug}`
  const title = home ? (page.meta.title ?? SITE_NAME) : `${page.meta.title ?? page.title} | ${SITE_NAME}`
  const { description } = page.meta
  const en = page.lang === 'en'
  return {
    title,
    description,
    alternates: { canonical: path, languages: { [en ? 'ro' : 'en']: page.pair, [page.lang]: path } },
    openGraph: {
      type: 'website',
      siteName: SITE_NAME,
      locale: en ? 'en_GB' : 'ro_RO',
      title,
      description,
      url: path,
      images: [
        {
          url: en ? '/images/share-en.png' : '/images/distribuire.png',
          width: 1200,
          height: 630,
          alt: en ? 'Davidson: van with the rear doors open, showing the insulated compartment' : 'Davidson: furgon cu ușile din spate deschise și compartiment izolat',
        },
      ],
    },
    twitter: { card: 'summary_large_image' },
  }
}
