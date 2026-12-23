import type { Metadata } from 'next'

import { company, getPage, pagePaths } from '@/data'
import type { Lang } from './i18n'

export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000').replace(/\/+$/, '')

export const siteMetadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  // A prototype carrying a real company's name stays out of search results.
  robots: { index: false, follow: false },
}

export const pageMeta = (lang: Lang, slug: string): Metadata => {
  const page = getPage(lang, slug)
  if (!page) return {}
  const paths = pagePaths(page.key)
  const title = `${page.meta.title} | ${company.name}`
  const { description } = page.meta
  return {
    title,
    description,
    alternates: { canonical: paths[lang], languages: paths },
    openGraph: {
      title,
      description,
      url: paths[lang],
      siteName: company.name,
      locale: { ro: 'ro_RO', hu: 'hu_HU', en: 'en_GB' }[lang],
      type: 'website',
      images: [{ url: '/og.jpg', width: 1200, height: 630 }],
    },
    twitter: { card: 'summary_large_image' },
  }
}
