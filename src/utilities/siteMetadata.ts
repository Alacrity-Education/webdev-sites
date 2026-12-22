import type { Metadata } from 'next'
import company from '../../content/globals/company.json'
import { type Lang, LANGS, ROUTES, UI } from '@/i18n'
import type { Page } from '@/types'

export const SITE_NAME = company.name
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000').replace(/\/+$/, '')

/** The same for every root layout. */
export const baseMetadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: SITE_NAME,
  // An unofficial prototype under a real company's name: never indexed.
  robots: { index: false, follow: false },
  icons: { icon: [{ url: '/favicon.svg', type: 'image/svg+xml' }] },
  twitter: { card: 'summary_large_image' },
}

export const pageMetadata = (page: Page, lang: Lang): Metadata => {
  const path = ROUTES[page.key][lang]
  const title = page.key === 'home' ? page.meta.title! : `${page.meta.title ?? page.title} | ${SITE_NAME}`
  const { description } = page.meta
  return {
    title,
    description,
    alternates: { canonical: path, languages: Object.fromEntries(LANGS.map((l) => [l, ROUTES[page.key][l]])) },
    openGraph: { type: 'website', siteName: SITE_NAME, locale: UI[lang].locale, title, description, url: path, images: ['/og.png'] },
  }
}
