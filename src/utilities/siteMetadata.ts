import type { Metadata } from 'next'
import type { Page } from '@/types'

export const SITE_NAME = 'Hestia Protection'
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000').replace(/\/+$/, '')
/** The company's own site, linked from the footer of every page. */
export const OFFICIAL_URL = 'https://www.hestiaprotection.ro/'

/** Defaults for every page. */
export const baseMetadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: SITE_NAME,
  // An unofficial prototype under a real company's name: never indexed.
  robots: { index: false, follow: false },
  icons: { icon: [{ url: '/favicon.svg', type: 'image/svg+xml' }] },
}

export const pageMetadata = (page: Page): Metadata => {
  const path = page.slug === 'home' ? '/' : `/${page.slug}`
  const title = page.slug === 'home' || page.slug === 'en' ? (page.meta.title ?? SITE_NAME) : `${page.meta.title ?? page.title} | ${SITE_NAME}`
  const { description } = page.meta
  const [ro, en] = page.lang === 'ro' ? [path, page.alt] : [page.alt, path]
  return {
    title,
    description,
    alternates: { canonical: path, languages: { ro, en } },
    openGraph: { type: 'website', siteName: SITE_NAME, locale: page.lang === 'ro' ? 'ro_RO' : 'en_GB', title, description, url: path, images: [{ url: '/og.png', width: 1200, height: 630 }] },
  }
}
