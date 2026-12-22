import type { Metadata } from 'next'
import type { Page } from '@/types'

export const SITE_NAME = 'CONSTRUCT-BM Rădăuți'
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000').replace(/\/+$/, '')
/** The company's own site, linked from the footer of every page. */
export const OFFICIAL_URL = 'https://www.construct-bm.ro/'

export const pathOf = (slug: string) => (slug === 'home' ? '/' : `/${slug}`)
const front = (slug: string) => slug === 'home' || slug === 'en'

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
  const title = front(page.slug) ? (page.meta.title ?? SITE_NAME) : `${page.meta.title ?? page.title} | ${SITE_NAME}`
  const { description } = page.meta
  const languages = { [page.lang]: path, [page.lang === 'ro' ? 'en' : 'ro']: pathOf(page.other) }
  return {
    title,
    description,
    alternates: { canonical: path, languages },
    openGraph: {
      type: 'website',
      siteName: SITE_NAME,
      locale: page.lang === 'ro' ? 'ro_RO' : 'en_GB',
      title,
      description,
      url: path,
      images: [{ url: `${OFFICIAL_URL}Files/statia-de-concasare/03.jpg`, width: 667, height: 500 }],
    },
  }
}
