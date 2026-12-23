import type { Metadata } from 'next'
import type { Page } from '@/types'

export const SITE_NAME = 'Readymix Agregate'
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000').replace(/\/+$/, '')
/** The company's own site, linked from the footer of every page. */
export const OFFICIAL_URL = 'https://www.readymixagregate.ro/'

export const pathOf = (slug: string) => (slug === 'home' ? '/' : `/${slug}`)

/** Defaults for every page. */
export const baseMetadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: SITE_NAME,
  // An unofficial prototype under a real company's name: never indexed.
  robots: { index: false, follow: false },
  icons: { icon: [{ url: '/favicon.svg', type: 'image/svg+xml' }] },
}

export const pageMetadata = (page: Page): Metadata => {
  const path = pathOf(page.slug)
  const title = page.meta.title ?? `${page.title} | ${SITE_NAME}`
  const { description } = page.meta
  const pair = page.locale === 'ro' ? { ro: path, hu: page.other } : { ro: page.other, hu: path }
  return {
    title,
    description,
    alternates: { canonical: path, languages: pair },
    openGraph: {
      type: 'website',
      siteName: SITE_NAME,
      locale: page.locale === 'ro' ? 'ro_RO' : 'hu_HU',
      title,
      description,
      url: path,
      images: [{ url: '/og.jpg', width: 1200, height: 630, alt: SITE_NAME }],
    },
  }
}
