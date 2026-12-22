import type { Metadata } from 'next'
import type { Lang } from '@/types'

export const SITE_NAME = 'Primalact'
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000').replace(/\/+$/, '')
/** The company's own site, linked from the footer of every page. */
export const OFFICIAL_URL = 'https://primalact.ro/'

/** Defaults for every page. */
export const baseMetadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: SITE_NAME,
  // An unofficial prototype under a real company's name: never indexed.
  robots: { index: false, follow: false },
  icons: { icon: [{ url: '/favicon.svg', type: 'image/svg+xml' }] },
}

type Info = { lang: Lang; url: string; twin: string; title: string; description: string; home?: boolean }

export const pageMetadata = ({ lang, url, twin, title: name, description, home }: Info): Metadata => {
  const title = home ? name : `${name} | ${SITE_NAME}`
  const image = {
    url: '/images/distribuire.jpg',
    width: 1200,
    height: 630,
    alt: lang === 'ro' ? 'Cașcaval Rucăr, struguri și sigla Primalact' : 'Rucăr cheese, grapes and the Primalact logo',
  }
  return {
    title,
    description,
    alternates: { canonical: url, languages: { [lang]: url, [lang === 'ro' ? 'en' : 'ro']: twin } },
    openGraph: { type: 'website', siteName: SITE_NAME, locale: lang === 'ro' ? 'ro_RO' : 'en_GB', title, description, url, images: [image] },
    twitter: { card: 'summary_large_image' },
  }
}
