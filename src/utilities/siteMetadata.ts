import type { Metadata } from 'next'
import type { Page } from '@/types'

export const SITE_NAME = 'Imaculat Lukoserv'
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000').replace(/\/+$/, '')
/** The company's own site, linked from the footer of every page. */
export const OFFICIAL_URL = 'https://imaculat.ro/'

/** Defaults for every page. */
export const baseMetadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: SITE_NAME,
  // An unofficial prototype under a real company's name: never indexed.
  robots: { index: false, follow: false },
  icons: { icon: [{ url: '/favicon.svg', type: 'image/svg+xml' }] },
}

const address = (slug: string) => (slug === 'home' ? '/' : `/${slug}`)

export const pageMetadata = (page: Page): Metadata => {
  const ro = page.lang === 'ro'
  const path = address(page.slug)
  const twin = address(page.twin)
  const title = page.slug === 'home' || page.slug === 'en' ? page.meta.title! : `${page.meta.title ?? page.title} | ${SITE_NAME}`
  const { description } = page.meta
  return {
    title,
    description,
    alternates: { canonical: path, languages: { ro: ro ? path : twin, en: ro ? twin : path } },
    openGraph: {
      type: 'website',
      siteName: SITE_NAME,
      locale: ro ? 'ro_RO' : 'en_GB',
      title,
      description,
      url: path,
      images: [
        {
          url: '/images/imagine-distribuire.jpg',
          width: 1200,
          height: 630,
          alt: ro ? 'Sigla Imaculat Lukoserv și un rând de pliculețe de zahăr personalizate' : 'The Imaculat Lukoserv logo and a row of printed sugar sachets',
        },
      ],
    },
    twitter: { card: 'summary_large_image' },
  }
}
