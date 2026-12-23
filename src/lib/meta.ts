import type { Metadata } from 'next'

import { company, getPage, pathOf } from '@/data'

const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000').replace(/\/+$/, '')

export const siteMetadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  // A prototype carrying a real company's name stays out of search results.
  robots: { index: false, follow: false },
}

export const pageMeta = (slug: string): Metadata => {
  const page = getPage(slug)
  if (!page) return {}
  const title = `${page.meta.title} | ${company.name}`
  const { description } = page.meta
  const url = pathOf(slug)
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: { title, description, url, siteName: company.name, locale: 'ro_RO', type: 'website', images: [{ url: '/og.jpg', width: 1200, height: 630 }] },
    twitter: { card: 'summary_large_image' },
  }
}
