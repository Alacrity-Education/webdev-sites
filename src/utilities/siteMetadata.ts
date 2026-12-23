import type { Metadata } from 'next'
import type { Page } from '@/types'

export const SITE_NAME = 'Optimatic Solutions'
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000').replace(/\/+$/, '')
/** The company's own site, linked from the footer of every page. */
export const OFFICIAL_URL = 'https://optimaticsolutions.ro/'

const at = (slug: string) => (slug === 'home' ? '/' : `/${slug}`)

/** Defaults for every page. */
export const baseMetadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: SITE_NAME,
  // An unofficial prototype under a real company's name: never indexed.
  robots: { index: false, follow: false },
  icons: { icon: [{ url: '/favicon.svg', type: 'image/svg+xml' }] },
}

export const pageMetadata = (page: Page): Metadata => {
  const home = page.slug === 'home' || page.slug === 'en'
  const title = home ? (page.meta.title ?? SITE_NAME) : `${page.meta.title ?? page.title} | ${SITE_NAME}`
  const { description } = page.meta
  const ro = page.lang === 'ro'
  return {
    title,
    description,
    alternates: { canonical: at(page.slug), languages: { ro: at(ro ? page.slug : page.pair), en: at(ro ? page.pair : page.slug) } },
    openGraph: {
      type: 'website',
      siteName: SITE_NAME,
      locale: ro ? 'ro_RO' : 'en_GB',
      title,
      description,
      url: at(page.slug),
      images: [{ url: '/optimatic-share.png', width: 1200, height: 630, alt: ro ? 'Optimatic Solutions: proiectare, inginerie și consultanță pentru petrol și gaze' : 'Optimatic Solutions: design, engineering and consulting for oil and gas' }],
    },
  }
}
