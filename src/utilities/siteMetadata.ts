import type { Metadata } from 'next'
import { pathOf, versionsOf } from '@/data/site'
import type { Page } from '@/types'

export const SITE_NAME = 'Kárpát-Fa'
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000').replace(/\/+$/, '')
/** The company's own site, linked from the footer of every page. */
export const OFFICIAL_URL = 'https://karpat-fa.ro/'

/** Defaults for every page. */
export const baseMetadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: SITE_NAME,
  // An unofficial prototype under a real company's name: never indexed.
  robots: { index: false, follow: false },
  icons: { icon: [{ url: '/favicon.svg', type: 'image/svg+xml' }] },
  openGraph: { siteName: SITE_NAME, images: [{ url: '/og.jpg', width: 1200, height: 630 }] },
}

export const pageMetadata = async (page: Page): Promise<Metadata> => {
  const path = pathOf(page)
  const title = page.key === 'home' ? page.meta.title! : `${page.meta.title ?? page.title} | ${SITE_NAME}`
  const { description } = page.meta
  return {
    title,
    description,
    alternates: { canonical: path, languages: await versionsOf(page) },
    openGraph: {
      type: 'website',
      siteName: SITE_NAME,
      locale: { ro: 'ro_RO', hu: 'hu_HU', en: 'en_GB' }[page.lang],
      title,
      description,
      url: path,
      images: [{ url: '/og.jpg', width: 1200, height: 630 }],
    },
  }
}
