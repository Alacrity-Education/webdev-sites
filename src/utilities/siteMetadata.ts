import type { Metadata } from 'next'
import { getTranslations, pathOf } from '@/data/site'
import type { Lang } from '@/i18n'
import type { Page } from '@/types'

export const SITE_NAME = 'Herlan & Associates'
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000').replace(/\/+$/, '')
const LOCALES: Record<Lang, string> = { ro: 'ro_RO', en: 'en_GB', de: 'de_DE' }

export const baseMetadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  // An unofficial prototype under a real company's name: never indexed.
  robots: { index: false, follow: false },
  icons: { icon: [{ url: '/favicon.svg', type: 'image/svg+xml' }] },
  openGraph: { images: ['/herlan-share.png'] },
  twitter: { card: 'summary_large_image' },
}

export const pageMetadata = async (page: Page): Promise<Metadata> => {
  const { lang, slug, title, meta } = page
  const path = pathOf(page)
  const full = slug === 'home' ? meta.title! : `${meta.title ?? title} | ${SITE_NAME}`
  const { description } = meta
  return {
    ...baseMetadata,
    title: full,
    description,
    alternates: { canonical: path, languages: (await getTranslations())[path] },
    openGraph: { type: 'website', siteName: SITE_NAME, locale: LOCALES[lang], title: full, description, url: path, images: ['/herlan-share.png'] },
  }
}
