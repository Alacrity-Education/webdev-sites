import type { Metadata } from 'next'
import { href } from '@/data/site'
import type { Page } from '@/types'

export const SITE_NAME = 'Bon Steel'
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000').replace(
  /\/+$/,
  '',
)
/** The firm's own site, linked from the footer of every page. */
export const OFFICIAL_URL = 'https://bonsteel.ro/'

export const siteMetadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: SITE_NAME,
  // An unofficial prototype under a real company's name: never indexed.
  robots: { index: false, follow: false },
  icons: { icon: [{ url: '/favicon.svg', type: 'image/svg+xml' }] },
  twitter: { card: 'summary_large_image' },
}

export const pageMetadata = (page: Page): Metadata => {
  const title = page.meta.title ?? `${page.title} | ${SITE_NAME}`
  const { description } = page.meta
  const url = href(page)
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      type: 'website',
      siteName: SITE_NAME,
      locale: page.lang === 'ro' ? 'ro_RO' : 'en_GB',
      title,
      description,
      url,
      images: [{ url: '/og-bon-steel.png', width: 1200, height: 630 }],
    },
  }
}
