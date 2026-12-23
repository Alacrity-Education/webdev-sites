import type { Metadata } from 'next'
import type { Page } from '@/types'

export const SITE_NAME = 'Arcom Gealan'
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000').replace(/\/+$/, '')
/** The company's own site, linked from the footer of every page. */
export const OFFICIAL_URL = 'https://arcom-gealan.ro/'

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
  const title = page.slug === 'home' ? page.meta.title! : `${page.meta.title ?? page.title} | ${SITE_NAME}`
  const { description } = page.meta
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: 'website',
      siteName: SITE_NAME,
      locale: 'ro_RO',
      title,
      description,
      url: path,
      images: [{ url: 'https://arcom-gealan.ro/images/portofoliu/1/BIP_4919.jpg', width: 600, height: 402 }],
    },
  }
}
