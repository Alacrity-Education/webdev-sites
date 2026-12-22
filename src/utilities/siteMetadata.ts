import type { Metadata } from 'next'
import type { Page } from '@/types'

export const SITE_NAME = 'Nokiplast'
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000').replace(/\/+$/, '')
/** The company's own site, linked from the footer of every page. */
export const OFFICIAL_URL = 'https://nokiplast.ro/'

/** Defaults for every page. */
export const baseMetadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: SITE_NAME,
  // An unofficial prototype under a real company's name: never indexed.
  robots: { index: false, follow: false },
  icons: { icon: [{ url: '/favicon.svg', type: 'image/svg+xml' }] },
}

export const pageMetadata = (page: Page): Metadata => {
  const home = page.slug === 'home' || page.slug === 'hu'
  const path = page.slug === 'home' ? '/' : `/${page.slug}`
  const title = home ? page.meta.title! : `${page.meta.title ?? page.title} | ${SITE_NAME}`
  const { description } = page.meta
  const languages = page.lang === 'ro' ? { ro: path, hu: page.alternate } : { ro: page.alternate, hu: path }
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
      images: [{ url: 'https://nokiplast.ro/uploaded_files/banner%20kepek%202022/nokiplast%20banner%204.jpg', width: 1920, height: 700 }],
    },
  }
}
