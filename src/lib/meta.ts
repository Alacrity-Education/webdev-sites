import type { Metadata } from 'next'

import { company, findRoute, say } from '@/data'
import type { Lang } from './i18n'

export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000').replace(/\/+$/, '')

export const siteMetadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  // A prototype carrying a real company's name stays out of search results.
  robots: { index: false, follow: false },
}

export const pageMeta = (lang: Lang, href: string): Metadata => {
  const route = findRoute(lang, href)
  if (!route) return {}
  const { page, category, paths } = route
  const groups = category?.groups.map((g) => say(g.name, lang)).join(', ')
  const title = `${page ? page.meta.title : say(category.name, lang)} | ${company.name}`
  const description = page
    ? page.meta.description
    : lang === 'hu'
      ? `${say(category.name, lang)} a Termoplus Ind csíkszeredai üzletében: ${groups}.`
      : `${say(category.name, lang)} la magazinul Termoplus Ind din Miercurea Ciuc: ${groups}.`
  return {
    title,
    description,
    alternates: { canonical: paths[lang], languages: paths },
    openGraph: {
      title,
      description,
      url: paths[lang],
      siteName: company.name,
      locale: { hu: 'hu_HU', ro: 'ro_RO' }[lang],
      type: 'website',
      images: [{ url: '/og.jpg', width: 1200, height: 630 }],
    },
    twitter: { card: 'summary_large_image' },
  }
}
