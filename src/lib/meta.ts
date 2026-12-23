import type { Metadata } from 'next'

import { META } from '@content/meta'
import { LANGS, PATHS, type Lang, type PageKey } from './i18n'

const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000').replace(/\/+$/, '')

export const siteMetadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  icons: '/favicon.svg',
  // A prototype carrying a real company's name stays out of search results.
  robots: { index: false, follow: false },
}

export const pageMeta = (lang: Lang, page: PageKey): Metadata => {
  const { title, description } = META[page][lang]
  const full = `${title} | Favorit Trans`
  return {
    title: full,
    description,
    alternates: { canonical: PATHS[page][lang], languages: Object.fromEntries(LANGS.map((l) => [l, PATHS[page][l]])) },
    openGraph: {
      title: full,
      description,
      url: PATHS[page][lang],
      siteName: 'Favorit Trans',
      locale: { ro: 'ro_RO', hu: 'hu_HU' }[lang],
      type: 'website',
      images: [{ url: '/og.jpg', width: 1200, height: 630 }],
    },
    twitter: { card: 'summary_large_image' },
  }
}
