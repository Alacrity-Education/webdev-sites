import type { Metadata } from 'next'
import { pathOf } from '@/data/site'
import type { Lang, Page } from '@/types'

export const SITE_NAME = 'Metalsil Prod'
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000').replace(/\/+$/, '')
/** The company's own site, linked from the footer of every page. */
export const OFFICIAL_URL: Record<Lang, string> = { ro: 'http://www.metalsilprod.ro/ro/', en: 'http://www.metalsilprod.ro/en/' }

const images = [{ url: '/images/share.jpg', width: 1200, height: 630 }]

/** Defaults for every page. */
export const baseMetadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: SITE_NAME,
  // An unofficial prototype under a real company's name: never indexed.
  robots: { index: false, follow: false },
  icons: { icon: [{ url: '/favicon.svg', type: 'image/svg+xml' }] },
  openGraph: { images },
}

export const pageMetadata = (page: Page): Metadata => {
  const front = page.slug === 'home' || page.slug === 'en'
  const title = front ? page.meta.title! : `${page.meta.title ?? page.title} | ${SITE_NAME}`
  const { description } = page.meta
  const url = pathOf(page.slug)
  return {
    title,
    description,
    alternates: { canonical: url, languages: { [page.lang]: url, [page.lang === 'ro' ? 'en' : 'ro']: page.other } },
    openGraph: { type: 'website', siteName: SITE_NAME, locale: page.lang === 'ro' ? 'ro_RO' : 'en_GB', title, description, url, images },
  }
}
