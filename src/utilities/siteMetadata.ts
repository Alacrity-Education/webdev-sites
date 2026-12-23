import type { Metadata } from 'next'
import { pathOf, versions } from '@/data/site'
import type { Page } from '@/types'

export const SITE_NAME = 'Wegland Alpin'
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000').replace(/\/+$/, '')
/** The company's own site, linked from the footer of every page. */
export const OFFICIAL_URL = 'http://www.weglandalpin.ro/'

/** The picture shown when a link to the site is shared (public/og.jpg). */
const shareImage = { url: '/og.jpg', width: 1200, height: 630, alt: 'Wegland Alpin' }

/** Defaults for every page. */
export const baseMetadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: SITE_NAME,
  // An unofficial prototype under a real company's name: never indexed.
  robots: { index: false, follow: false },
  icons: { icon: [{ url: '/favicon.svg', type: 'image/svg+xml' }] },
  openGraph: { type: 'website', siteName: SITE_NAME, images: [shareImage] },
  twitter: { card: 'summary_large_image' },
}

const LOCALE = { ro: 'ro_RO', hu: 'hu_HU', it: 'it_IT', uk: 'uk_UA', en: 'en_GB' }

export const pageMetadata = async (page: Page): Promise<Metadata> => {
  const path = pathOf(page)
  const title = page.key === 'home' ? page.meta.title! : `${page.meta.title ?? page.title} | ${SITE_NAME}`
  const { description } = page.meta
  return {
    title,
    description,
    alternates: { canonical: path, languages: Object.fromEntries((await versions(page.key)).map((v) => [v.lang, v.href])) },
    openGraph: { type: 'website', siteName: SITE_NAME, locale: LOCALE[page.lang], title, description, url: path, images: [shareImage] },
  }
}
