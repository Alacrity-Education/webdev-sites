import type { Metadata } from 'next'
import { texts } from '@/data/site'
import { ROUTES } from '@/routes'
import type { Lang, PageKey } from '@/types'

export const SITE_NAME = 'Ramina'
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000').replace(/\/+$/, '')

export const baseMetadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: SITE_NAME,
  // An unofficial prototype under a real company's name: never indexed.
  robots: { index: false, follow: false },
  icons: { icon: [{ url: '/favicon.svg', type: 'image/svg+xml' }] },
}

export const pageMetadata = (key: PageKey, lang: Lang, name: string, description: string): Metadata => {
  const title = key === 'home' ? name : `${name} | ${SITE_NAME}`
  const url = ROUTES[key][lang]
  return {
    title,
    description,
    alternates: { canonical: url, languages: ROUTES[key] },
    openGraph: {
      type: 'website',
      siteName: SITE_NAME,
      locale: lang === 'ro' ? 'ro_RO' : 'en_GB',
      title,
      description,
      url,
      images: [{ url: '/ramina-mobilier.png', width: 1200, height: 630, alt: texts.home.title[lang] }],
    },
  }
}
