import type { Metadata } from 'next'
import { getPairs, pathOf } from '@/data/site'
import type { Lang } from '@/i18n'
import type { Page } from '@/types'

export const SITE_NAMES: Record<Lang, string> = { ro: 'SMART Integration București', en: 'SMART Integration Bucharest' }
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000').replace(/\/+$/, '')

export const baseMetadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  // An unofficial prototype under a real company's name: never indexed.
  robots: { index: false, follow: false },
  icons: { icon: [{ url: '/favicon.svg', type: 'image/svg+xml' }] },
  openGraph: { images: ['/smart-integration-share.png'] },
  twitter: { card: 'summary_large_image' },
}

export const pageMetadata = async (page: Page): Promise<Metadata> => {
  const { lang, slug, title, meta } = page
  const path = pathOf(page)
  const other = (await getPairs())[path]!
  const full = slug === 'home' ? meta.title! : `${meta.title ?? title} | ${SITE_NAMES[lang]}`
  const { description } = meta
  return {
    ...baseMetadata,
    title: full,
    description,
    alternates: { canonical: path, languages: lang === 'ro' ? { ro: path, en: other } : { ro: other, en: path } },
    openGraph: {
      type: 'website',
      siteName: SITE_NAMES[lang],
      locale: lang === 'ro' ? 'ro_RO' : 'en_GB',
      title: full,
      description,
      url: path,
      images: ['/smart-integration-share.png'],
    },
  }
}
