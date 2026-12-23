import type { Metadata } from 'next'
import type { Page } from '@/types'

export const SITE_NAME = 'CUSCO'
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000').replace(/\/+$/, '')
/** The company's own site, linked from the footer of every page. */
export const OFFICIAL_URL = 'https://cusco-ltd.com/'

/** Defaults for every page. */
export const baseMetadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: SITE_NAME,
  // An unofficial prototype under a real company's name: never indexed.
  robots: { index: false, follow: false },
  icons: { icon: [{ url: '/cusco-icon.svg', type: 'image/svg+xml' }] },
}

export const pageMetadata = (page: Page): Metadata => {
  const path = (slug: string) => (slug === 'home' ? '/' : `/${slug}`)
  const { title, description } = page.meta
  const url = path(page.slug)
  return {
    title,
    description,
    alternates: { canonical: url, languages: { [page.lang]: url, [page.lang === 'ro' ? 'en' : 'ro']: path(page.other) } },
    openGraph: { type: 'website', siteName: SITE_NAME, locale: page.lang === 'ro' ? 'ro_RO' : 'en_GB', title, description, url, images: [{ url: '/images/cusco-share.jpg', width: 1200, height: 630 }] },
  }
}
