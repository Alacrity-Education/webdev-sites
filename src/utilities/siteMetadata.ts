import type { Metadata } from 'next'
import { hrefOf } from '@/data/site'
import type { Lang, Page } from '@/types'

export const SITE_NAME = 'CompuGraFix'
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000').replace(/\/+$/, '')
/** The company's own site, linked from the footer of every page. */
export const OFFICIAL_URL: Record<Lang, string> = { en: 'https://compugrafix.ro/', ro: 'https://compugrafix.ro/index-ro.html' }

/** Defaults for every page. */
export const baseMetadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: SITE_NAME,
  // An unofficial prototype under a real company's name: never indexed.
  robots: { index: false, follow: false },
  icons: { icon: [{ url: '/favicon.svg', type: 'image/svg+xml' }] },
}

export const pageMetadata = (page: Page): Metadata => {
  const [path, other] = [hrefOf(page.slug), hrefOf(page.alt)]
  const title = page.meta.title ?? `${page.title} | ${SITE_NAME}`
  const { description } = page.meta
  return {
    title,
    description,
    alternates: { canonical: path, languages: page.lang === 'en' ? { en: path, ro: other } : { en: other, ro: path } },
    openGraph: {
      type: 'website',
      siteName: SITE_NAME,
      locale: page.lang === 'en' ? 'en_GB' : 'ro_RO',
      title,
      description,
      url: path,
      images: [{ url: `/share-${page.lang}.png`, width: 1200, height: 630 }],
    },
  }
}
