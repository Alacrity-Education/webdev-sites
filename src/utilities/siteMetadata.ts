import type { Metadata } from 'next'

export const SITE_NAME = 'Envirotech'
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000').replace(/\/+$/, '')
/** The company's own site, linked from the footer of every page. */
export const OFFICIAL_URL = 'https://envirotech.ro/'

const shareImage = { url: '/distribuire.png', width: 1200, height: 630, alt: 'Envirotech, Constanța: baraj plutitor întins pe apă, desen' }

/** Defaults for every page; the 404 page has only these. */
export const baseMetadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: SITE_NAME,
  // An unofficial prototype under a real company's name: never indexed.
  robots: { index: false, follow: false },
  icons: { icon: [{ url: '/favicon.svg', type: 'image/svg+xml' }] },
  openGraph: { type: 'website', siteName: SITE_NAME, locale: 'ro_RO', images: [shareImage] },
}

export const pageMetadata = (page: { slug: string; title: string; meta: { title?: string; description: string } }): Metadata => {
  const path = page.slug === 'home' ? '/' : `/${page.slug}`
  const title = page.slug === 'home' ? (page.meta.title ?? SITE_NAME) : `${page.meta.title ?? page.title} | ${SITE_NAME}`
  const { description } = page.meta
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { type: 'website', siteName: SITE_NAME, locale: 'ro_RO', title, description, url: path, images: [shareImage] },
  }
}
