import type { Metadata } from 'next'
import type { Page } from '@/types'
import { pairOf } from './languages'

export const SITE_NAME = 'EMI Trans Com'
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000').replace(/\/+$/, '')
/** The company's own site, linked from the footer of every page. */
export const OFFICIAL_URL = 'https://emitranscom.ro/'

/** The picture shown when a link to the site is shared: the company's own photo. */
const shareImage = (lang: string) => ({ url: `${OFFICIAL_URL}imagini/galerie/2010_04_27_11_23_07_800x600.jpg`, width: 800, height: 600, alt: lang === 'en' ? 'Excavation, levelling and compaction works' : 'Lucrări de excavare, nivelare și compactare' })

export const baseMetadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: SITE_NAME,
  // An unofficial prototype under a real company's name: never indexed.
  robots: { index: false, follow: false },
  icons: { icon: [{ url: '/favicon.svg', type: 'image/svg+xml' }] },
  openGraph: { type: 'website', siteName: SITE_NAME, images: [shareImage('ro')] },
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
    openGraph: { type: 'website', siteName: SITE_NAME, locale: page.lang === 'en' ? 'en_GB' : 'ro_RO', title, description, url: path, images: [shareImage(page.lang)] },
  }
}
