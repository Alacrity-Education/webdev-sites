import type { Metadata } from 'next'
import type { Page } from '@/types'
import { pairOf } from './languages'

export const SITE_NAME = 'Colcear Servcom'
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000').replace(/\/+$/, '')
/** The company's own site, linked from the footer of every page. */
export const OFFICIAL_URL = 'https://colcear.ro/'

/** The picture shown when a link to the site is shared (public/og.jpg). */
const shareImage = { url: '/og.jpg', width: 1200, height: 630, alt: 'Colcear Servcom, Caraș-Severin: exploatare forestieră, agregate de carieră, betoane, drumuri și poduri' }

export const baseMetadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: SITE_NAME,
  // An unofficial prototype under a real company's name: never indexed.
  robots: { index: false, follow: false },
  icons: { icon: [{ url: '/favicon.svg', type: 'image/svg+xml' }] },
  openGraph: { type: 'website', siteName: SITE_NAME, images: [shareImage] },
  twitter: { card: 'summary_large_image' },
}

export const pathOf = (page: { lang: string; slug: string }) =>
  `${page.lang === 'en' ? '/en' : ''}${page.slug === 'home' ? '' : `/${page.slug}`}` || '/'

export const pageMetadata = (page: Page): Metadata => {
  const path = pathOf(page)
  const title = page.slug === 'home' ? (page.meta.title ?? SITE_NAME) : `${page.meta.title ?? page.title} | ${SITE_NAME}`
  const { description } = page.meta
  return {
    title,
    description,
    alternates: { canonical: path, languages: pairOf(path) },
    openGraph: { type: 'website', siteName: SITE_NAME, locale: page.lang === 'en' ? 'en_GB' : 'ro_RO', title, description, url: path, images: [shareImage] },
  }
}
