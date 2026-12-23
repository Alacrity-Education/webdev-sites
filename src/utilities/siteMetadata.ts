import type { Metadata } from 'next'

export const SITE_NAME = 'Rogera'
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000').replace(/\/+$/, '')
/** The company's own site, linked from the footer of every page. */
export const OFFICIAL_URL = 'http://www.rogera.ro/'

/** Defaults for every page. */
export const baseMetadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: SITE_NAME,
  // An unofficial prototype under a real company's name: never indexed.
  robots: { index: false, follow: false },
  icons: { icon: [{ url: '/favicon.svg', type: 'image/svg+xml' }] },
}

export const pageMetadata = (page: { slug: string; title: string; meta: { title?: string; description: string } }): Metadata => {
  const path = page.slug === 'home' ? '/' : `/${page.slug}`
  const title = ['home', 'en', 'fr'].includes(page.slug) ? (page.meta.title ?? SITE_NAME) : `${page.meta.title ?? page.title} | ${SITE_NAME}`
  const { description } = page.meta
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { type: 'website', siteName: SITE_NAME, locale: { en: 'en_GB', fr: 'fr_FR' }[page.slug] ?? 'ro_RO', title, description, url: path, images: [{ url: '/distribuire.png', width: 1200, height: 630, alt: { en: 'Drawing: field, trees and power line', fr: 'Dessin : champ, arbres et ligne électrique' }[page.slug] ?? 'Desen: câmp, copaci și linie electrică' }] },
  }
}
