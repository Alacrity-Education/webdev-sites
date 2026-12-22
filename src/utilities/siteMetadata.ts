import type { Metadata } from 'next'
import { pathOf } from '@/strings'
import type { Page } from '@/types'

export const SITE_NAME = 'Casa de Traduceri'
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000').replace(/\/+$/, '')
/** The company's own site, linked from the footer of every page. */
export const OFFICIAL_URL = 'https://casadetraduceri.ro/'

/** Defaults for every page. */
export const baseMetadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: SITE_NAME,
  // An unofficial prototype under a real company's name: never indexed.
  robots: { index: false, follow: false },
  icons: { icon: [{ url: '/favicon.svg', type: 'image/svg+xml' }] },
}

export const pageMetadata = ({ slug, lang, pair, title: name, meta }: Page): Metadata => {
  const home = slug === 'home' || slug === 'en'
  const title = home ? (meta.title ?? SITE_NAME) : `${meta.title ?? name} | ${SITE_NAME}`
  const { description } = meta
  const url = pathOf(slug)
  return {
    title,
    description,
    alternates: { canonical: url, languages: { [lang]: url, [lang === 'ro' ? 'en' : 'ro']: pathOf(pair) } },
    openGraph: {
      type: 'website',
      siteName: SITE_NAME,
      locale: lang === 'ro' ? 'ro_RO' : 'en_GB',
      title,
      description,
      url,
      images: [{ url: '/partajare.png', width: 1200, height: 630, alt: SITE_NAME }],
    },
  }
}
