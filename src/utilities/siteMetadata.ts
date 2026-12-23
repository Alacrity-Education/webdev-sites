import type { Metadata } from 'next'
import type { Page } from '@/types'

export const SITE_NAME = 'Conemixt'
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000').replace(/\/+$/, '')
/** The company's own site, linked from the footer of every page. */
export const OFFICIAL_URL = 'https://www.conemixt.ro/'

/** Defaults for every page. */
export const baseMetadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: SITE_NAME,
  // An unofficial prototype under a real company's name: never indexed.
  robots: { index: false, follow: false },
  icons: { icon: [{ url: '/favicon.svg', type: 'image/svg+xml' }] },
}

export const pageMetadata = (page: Page, path: string, twin: string): Metadata => {
  const title = page.slug ? `${page.meta.title ?? page.title} | ${SITE_NAME}` : (page.meta.title ?? SITE_NAME)
  const { description } = page.meta
  const ro = page.lang === 'ro'
  return {
    title,
    description,
    alternates: { canonical: path, languages: { [page.lang]: path, [ro ? 'en' : 'ro']: twin } },
    openGraph: {
      type: 'website',
      siteName: SITE_NAME,
      locale: ro ? 'ro_RO' : 'en_GB',
      title,
      description,
      url: path,
      images: [{ url: '/images/distribuire.png', width: 1200, height: 630, alt: ro ? 'Conemixt: desen cu un excavator pe șenile' : 'Conemixt: drawing of a tracked excavator' }],
    },
    twitter: { card: 'summary_large_image' },
  }
}
