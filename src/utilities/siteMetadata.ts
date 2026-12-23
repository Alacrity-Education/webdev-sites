import type { Metadata } from 'next'
import type { Page } from '@/types'

export const SITE_NAME = 'RADIOCOM Bihor'
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000').replace(/\/+$/, '')
/** The company's own site, linked from the footer of every page. */
export const OFFICIAL_URL = 'https://radiotelecomunicatii.ro/'

/** The picture shown when a link to the site is shared (public/og*.jpg). */
const shareImage = {
  ro: { url: '/og.jpg', width: 1200, height: 630, alt: 'Sigla RADIOCOM Bihor și desenul unei stații de bază care transmite către o autospecială' },
  en: { url: '/og-en.jpg', width: 1200, height: 630, alt: 'The RADIOCOM Bihor logo and a drawing of a base station transmitting to a special vehicle' },
}

/** Defaults for every page. */
export const baseMetadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: SITE_NAME,
  // An unofficial prototype under a real company's name: never indexed.
  robots: { index: false, follow: false },
  icons: { icon: [{ url: '/favicon.svg', type: 'image/svg+xml' }] },
  twitter: { card: 'summary_large_image' },
}

export const pathOf = (slug: string) => (slug === 'home' ? '/' : `/${slug}`)

export const pageMetadata = (page: Page): Metadata => {
  const path = pathOf(page.slug)
  const home = page.slug === 'home' || page.slug === 'en'
  const title = home ? (page.meta.title ?? SITE_NAME) : `${page.meta.title ?? page.title} | ${SITE_NAME}`
  const { description } = page.meta
  const languages = page.translated ? { [page.lang]: path, [page.lang === 'ro' ? 'en' : 'ro']: page.other } : undefined
  return {
    title,
    description,
    alternates: { canonical: path, languages },
    openGraph: { type: 'website', siteName: SITE_NAME, locale: page.lang === 'ro' ? 'ro_RO' : 'en_GB', title, description, url: path, images: [shareImage[page.lang]] },
  }
}
