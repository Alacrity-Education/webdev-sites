import type { Metadata } from 'next'
import type { Page } from '@/types'

export const SITE_NAME = 'AEROQ'
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000').replace(/\/+$/, '')
/** The company's own site, linked from the footer of every page. */
export const OFFICIAL_URL = 'https://aeroq.ro/'

/** The picture shown when a link to the site is shared. */
const shareImage = { url: '/aeroq-share.png', width: 1200, height: 630, alt: 'Sigla AEROQ' }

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

export const pageMetadata = ({ slug, lang, title: name, meta }: Page): Metadata => {
  const home = slug === 'home' || slug === 'en'
  const path = slug === 'home' ? '/' : `/${slug}`
  const title = home ? (meta.title ?? SITE_NAME) : `${meta.title ?? name} | ${SITE_NAME}`
  const { description } = meta
  return {
    title,
    description,
    alternates: { canonical: path, ...(home ? { languages: { ro: '/', en: '/en' } } : {}) },
    openGraph: { type: 'website', siteName: SITE_NAME, locale: lang === 'en' ? 'en_GB' : 'ro_RO', title, description, url: path, images: [shareImage] },
  }
}
