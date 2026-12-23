import type { Metadata } from 'next'

import { company } from './data'

const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000').replace(/\/+$/, '')

export const siteMetadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  // A prototype carrying a real company's name stays out of search results.
  robots: { index: false, follow: false },
}

export const pageMeta = (path: string, title: string, description: string): Metadata => {
  const full = `${title} | ${company.name}`
  return {
    title: full,
    description,
    alternates: { canonical: path },
    openGraph: {
      title: full,
      description,
      url: path,
      siteName: company.name,
      locale: 'ro_RO',
      type: 'website',
      images: [{ url: '/og.png', width: 1200, height: 630 }],
    },
    twitter: { card: 'summary_large_image' },
  }
}
