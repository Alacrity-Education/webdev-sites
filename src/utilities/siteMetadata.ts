import type { Metadata } from 'next'
import type { Media } from '@/types'

export const SITE_NAME = 'Railing Design'
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000').replace(/\/+$/, '')
/** The company's own site, linked from the footer of every page. */
export const OFFICIAL_URL = 'https://www.railingdesign.ro/'

/** Picture for shared links to pages without a photo of their own: the photo of the home page. */
const SHARE_IMAGE: Pick<Media, 'url' | 'width' | 'height' | 'alt'> = {
  url: 'https://www.railingdesign.ro/files/reference/original/casa-privata-ploiesti-exterior-597.jpg',
  width: 1000,
  height: 664,
  alt: 'Casă pe malul apei, cu balustrade din sticlă la terasă și la etaj',
}

/** Defaults for every page. */
export const baseMetadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: SITE_NAME,
  // An unofficial prototype under a real company's name: never indexed.
  robots: { index: false, follow: false },
  icons: { icon: [{ url: '/favicon.svg', type: 'image/svg+xml' }] },
}

export const pageMetadata = (page: { slug: string; title: string; hero: { image?: Media }; meta: { title?: string; description: string } }): Metadata => {
  const path = page.slug === 'home' ? '/' : `/${page.slug}`
  const title = page.slug === 'home' ? (page.meta.title ?? SITE_NAME) : `${page.meta.title ?? page.title} | ${SITE_NAME}`
  const { description } = page.meta
  const { url, width, height, alt } = page.hero.image ?? SHARE_IMAGE
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { type: 'website', siteName: SITE_NAME, locale: 'ro_RO', title, description, url: path, images: [{ url, width, height, alt }] },
  }
}
