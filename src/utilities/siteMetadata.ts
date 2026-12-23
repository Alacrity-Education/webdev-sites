import type { Metadata } from 'next'
import type { Media } from '@/types'

export const SITE_NAME = 'Tricorp Events'
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000').replace(/\/+$/, '')
/** The company's own site, linked from the footer of every page. */
export const OFFICIAL_URL = 'https://tricorp-events.ro/'

/** Share picture of the pages without a large photo of their own: the stage built for Party Boat, 2009. */
const SHARE = { url: '/images/og-tricorp.jpg', width: 1200, height: 630, alt: 'Scenă cu grinzi și proiectoare mobile, montată de Tricorp' }

/** Defaults for every page. */
export const baseMetadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: SITE_NAME,
  // An unofficial prototype under a real company's name: never indexed.
  robots: { index: false, follow: false },
  icons: { icon: [{ url: '/favicon.svg', type: 'image/svg+xml' }] },
}

export const pageMetadata = (page: { slug: string; title: string; image?: Media; hero?: { image?: Media }; meta: { title?: string; description: string } }): Metadata => {
  const path = page.slug === 'home' ? '/' : `/${page.slug}`
  const title = page.slug === 'home' ? (page.meta.title ?? SITE_NAME) : `${page.meta.title ?? page.title} | ${SITE_NAME}`
  const { description } = page.meta
  const own = page.image ?? page.hero?.image
  const photo = own?.width && own.width >= 600 ? own : SHARE
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { type: 'website', siteName: SITE_NAME, locale: 'ro_RO', title, description, url: path, images: [{ url: photo.url, width: photo.width, height: photo.height, alt: photo.alt }] },
  }
}
