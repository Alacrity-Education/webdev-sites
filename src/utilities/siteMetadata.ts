import type { Metadata } from 'next'
import { langOf } from '@/data/site'
import { PAIRS } from '@/i18n'
import type { Page } from '@/types'

export const SITE_NAME = 'Ruady Service'
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000').replace(/\/+$/, '')
/** The company's own site, linked from the footer of every page. */
export const OFFICIAL_URL = 'https://ruady-service.ro/'

/** Defaults for every page. */
export const baseMetadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: SITE_NAME,
  // An unofficial prototype under a real company's name: never indexed.
  robots: { index: false, follow: false },
  icons: { icon: [{ url: '/favicon.svg', type: 'image/svg+xml' }] },
}

export const pageMetadata = (page: Page): Metadata => {
  const lang = langOf(page.slug)
  const path = page.slug === 'home' ? '/' : `/${page.slug}`
  const pair = PAIRS.find((p) => p[lang] === path)
  if (!pair) throw new Error(`content/pages: "${page.slug}" is missing from PAIRS in src/i18n.ts`)
  const home = path === '/' || path === '/en'
  const title = home ? (page.meta.title ?? SITE_NAME) : `${page.meta.title ?? page.title} | ${SITE_NAME}`
  const { description } = page.meta
  return {
    title,
    description,
    alternates: { canonical: path, languages: pair },
    openGraph: {
      type: 'website',
      siteName: SITE_NAME,
      locale: lang === 'ro' ? 'ro_RO' : 'en_GB',
      title,
      description,
      url: path,
      images: [
        {
          url: '/distribuire.png',
          width: 1200,
          height: 630,
          alt: lang === 'ro' ? 'Desen: nișe în perete, cu unelte pentru fiecare serviciu' : 'Drawing: wall niches holding the tools of each service',
        },
      ],
    },
  }
}
