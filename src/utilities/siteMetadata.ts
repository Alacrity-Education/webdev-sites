import type { Metadata } from 'next'
import type { Page } from '@/types'

export const SITE_NAME = 'Midan Impex'
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000').replace(/\/+$/, '')
/** The company's own site, linked from the footer of every page. */
export const OFFICIAL_URL = 'https://midanimpex.ro/'

/** Defaults for every page. */
export const baseMetadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: SITE_NAME,
  // An unofficial prototype under a real company's name: never indexed.
  robots: { index: false, follow: false },
  icons: { icon: [{ url: '/favicon.svg', type: 'image/svg+xml' }] },
}

export const pageMetadata = (page: Page): Metadata => {
  const path = page.slug === 'home' ? '/' : `/${page.slug}`
  const title = page.meta.title ?? `${page.title} | ${SITE_NAME}`
  const { description } = page.meta
  const languages = page.lang === 'hu' ? { hu: path, ro: page.alternate } : { hu: page.alternate, ro: path }
  return {
    title,
    description,
    alternates: { canonical: path, languages },
    openGraph: {
      type: 'website',
      siteName: SITE_NAME,
      locale: page.lang === 'ro' ? 'ro_RO' : 'hu_HU',
      title,
      description,
      url: path,
      images: [{ url: '/images/midan-impex-share.png', width: 1200, height: 630 }],
    },
  }
}
