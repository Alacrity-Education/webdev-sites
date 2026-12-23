import type { Metadata } from 'next'

export const SITE_NAME = 'Distrisan'
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000').replace(/\/+$/, '')
/** The company's own site, linked from the footer of every page. */
export const OFFICIAL_URL = 'https://distrisan.ro/'

/** The picture shown when a link to the site is shared (public/og.jpg). */
const shareImage = { url: '/og.jpg', width: 1200, height: 630, alt: 'Sigla Distrisan și titlul „Instalații electrice, PRAM și distribuție de energie în Brăila”, cu fotografia unor echipamente electrice de înaltă tensiune' }

/** Defaults for every page. */
export const baseMetadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: SITE_NAME,
  // An unofficial prototype under a real company's name: never indexed.
  robots: { index: false, follow: false },
  icons: { icon: [{ url: '/favicon.svg', type: 'image/svg+xml' }] },
  openGraph: { type: 'website', siteName: SITE_NAME, locale: 'ro_RO', images: [shareImage] },
  twitter: { card: 'summary_large_image' },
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
