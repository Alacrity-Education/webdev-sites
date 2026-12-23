import type { Metadata } from 'next'

import { texts } from '@/content'
import { company } from './data'
import { LANGS, PATHS, type Lang, type PageKey } from './routes'

const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000').replace(/\/+$/, '')

export const siteMetadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  // A prototype carrying a real company's name stays out of search results.
  robots: { index: false, follow: false },
}

export const pageMeta = (lang: Lang, key: PageKey): Metadata => {
  const { title, description } = texts[lang].meta[key]!
  const full = `${title} | ${company.name}`
  return {
    title: full,
    description,
    alternates: {
      canonical: PATHS[lang][key],
      languages: Object.fromEntries(LANGS.filter((l) => PATHS[l][key]).map((l) => [l, PATHS[l][key]!])),
    },
    openGraph: {
      title: full,
      description,
      url: PATHS[lang][key],
      siteName: company.name,
      locale: { ro: 'ro_RO', hu: 'hu_HU', en: 'en_GB' }[lang],
      type: 'website',
      images: [{ url: '/og.png', width: 1200, height: 630 }],
    },
    twitter: { card: 'summary_large_image' },
  }
}
