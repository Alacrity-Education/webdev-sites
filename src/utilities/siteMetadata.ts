import type { Metadata } from 'next'
import { getPages, pathOf } from '@/data/site'
import type { Page } from '@/types'

export const SITE_NAME = 'Vegetal Strateg'
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000').replace(/\/+$/, '')
/** The company's own site, linked from the footer of every page. */
export const OFFICIAL_URL = 'https://vegetalstrateg.ro/'

/** Defaults for every page. */
export const baseMetadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  // An unofficial prototype under a real company's name: never indexed.
  robots: { index: false, follow: false },
  icons: { icon: [{ url: '/favicon.svg', type: 'image/svg+xml' }] },
}

export const pageMetadata = async (page: Page): Promise<Metadata> => {
  const { title, description } = page.meta
  const url = pathOf(page)
  return {
    title,
    description,
    alternates: { canonical: url, languages: Object.fromEntries((await getPages()).map((p) => [p.lang, pathOf(p)])) },
    openGraph: {
      type: 'website',
      siteName: SITE_NAME,
      locale: page.locale,
      title,
      description,
      url,
      images: [{ url: '/vegetalstrateg-og.png', width: 1200, height: 630 }],
    },
  }
}
