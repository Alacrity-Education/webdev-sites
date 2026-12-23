import type { Metadata } from 'next'
import type { Page } from '@/types'
import { pathOf } from '@/data/site'

export const SITE_NAME = 'International Plating'
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000').replace(/\/+$/, '')
/** The company's own site, linked from the footer of every page. */
export const OFFICIAL_URL = 'https://internationalplating.ro/'

/** Defaults for every page. */
export const baseMetadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: SITE_NAME,
  // An unofficial prototype under a real company's name: never indexed.
  robots: { index: false, follow: false },
  icons: { icon: [{ url: '/favicon.svg', type: 'image/svg+xml' }] },
}

export const pageMetadata = (page: Page): Metadata => {
  const path = pathOf(page.slug)
  const title = page.meta.title ?? `${page.title} | ${SITE_NAME}`
  const { description } = page.meta
  return {
    title,
    description,
    alternates: { canonical: path, languages: { [page.lang]: path, [page.lang === 'ro' ? 'en' : 'ro']: page.other } },
    openGraph: {
      type: 'website',
      siteName: SITE_NAME,
      locale: page.lang === 'ro' ? 'ro_RO' : 'en_GB',
      title,
      description,
      url: path,
      images: [{ url: '/images/share.jpg', width: 1200, height: 630 }],
    },
  }
}
