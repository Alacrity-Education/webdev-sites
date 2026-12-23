import type { Metadata } from 'next'
import type { Page } from '@/types'

export const SITE_NAME = 'FONSS'
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000').replace(/\/+$/, '')
/** The organisation's own site, linked from the footer of every page. */
export const OFFICIAL_URL = 'https://fonss.ro'

/** The picture shown when a link to the site is shared (public/og.jpg). */
export const shareImage = { url: '/og.jpg', width: 1200, height: 630, alt: 'Sigla FONSS și titlul „47 de organizații, servicii sociale în 26 de județe”' }

/** Shared by the Romanian and English layouts. */
export const baseMetadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: SITE_NAME,
  // An unofficial prototype under a real organisation's name: never indexed.
  robots: { index: false, follow: false },
  icons: { icon: [{ url: '/favicon.svg', type: 'image/svg+xml' }] },
  openGraph: { type: 'website', siteName: SITE_NAME, locale: 'ro_RO', images: [shareImage] },
  twitter: { card: 'summary_large_image' },
}

export const pageMetadata = (page: Page): Metadata => {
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
