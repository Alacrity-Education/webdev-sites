import type { Metadata } from 'next'
import { CATALOG, categoryPath, sizeOf } from '@/catalog'
import { getContact, getPairs, pathOf } from '@/data/site'
import { countOf, type Lang } from '@/i18n'
import type { Category, Page } from '@/types'

export const SITE_NAME = 'Meridian Metal'
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000').replace(/\/+$/, '')
/** The company's own site, linked from the footer of every page. */
export const OFFICIAL_URL = 'https://meridianmetal.ro/'

export const baseMetadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  // An unofficial prototype under a real company's name: never indexed.
  robots: { index: false, follow: false },
  icons: { icon: [{ url: '/favicon.svg', type: 'image/svg+xml' }] },
  twitter: { card: 'summary_large_image' },
}

const metadata = async (lang: Lang, path: string, title: string, description: string, twin = true): Promise<Metadata> => {
  const other = (await getPairs())[path]!
  return {
    ...baseMetadata,
    title,
    description,
    alternates: { canonical: path, ...(twin && { languages: lang === 'ro' ? { ro: path, de: other } : { ro: other, de: path } }) },
    openGraph: {
      type: 'website',
      siteName: SITE_NAME,
      locale: lang === 'ro' ? 'ro_RO' : 'de_DE',
      title,
      description,
      url: path,
      images: [{ url: `/og-${lang}.jpg`, width: 1200, height: 630, alt: title }],
    },
  }
}

export const pageMetadata = (p: Page) =>
  metadata(p.lang, pathOf(p), p.slug === 'home' ? p.meta.title! : `${p.meta.title ?? p.title} | ${SITE_NAME}`, p.meta.description)

export const categoryMetadata = async (lang: Lang, c: Category) => {
  const { phone } = await getContact()
  const n = countOf(sizeOf(c), lang)
  return metadata(
    lang,
    categoryPath(lang, c),
    `${c.name} | ${SITE_NAME}`,
    lang === 'ro'
      ? `${c.name}: ${n} cu descriere, cod de articol și ambalaj. Meridian Metal, Hunedoara, telefon ${phone}.`
      : `${c.name}: ${n} mit Beschreibung, Artikelnummer und Gebinde. Meridian Metal, Hunedoara, Telefon ${phone}.`,
    CATALOG[lang === 'ro' ? 'de' : 'ro'].some((d) => d.key === c.key),
  )
}
