import type { Metadata } from 'next'
import lab from '../../content/globals/lab.json'
import { type Lang, LANGS, ROUTES, UI } from '@/i18n'
import type { Page } from '@/types'

export const SITE_NAME = lab.name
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
  const row = ROUTES[page.key] as Partial<Record<Lang, string>>
  const path = row[lang]!
  const title = page.key === 'home' ? page.meta.title! : `${page.meta.title ?? page.title} | ${SITE_NAME} ${lang === 'hu' ? 'Szováta' : 'Sovata'}`
  const { description } = page.meta
  const languages = Object.fromEntries(LANGS.flatMap((l) => (row[l] ? [[l, row[l]]] : [])))
  return {
    title,
    description,
    alternates: { canonical: path, languages },
    openGraph: { type: 'website', siteName: SITE_NAME, locale: UI[lang].locale, title, description, url: path, images: [{ url: `/share-${lang}.png`, width: 1200, height: 630 }] },
  }
}
