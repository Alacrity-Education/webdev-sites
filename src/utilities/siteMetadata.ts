import type { Metadata } from 'next'
import { href, LANGS, UI } from '@/i18n'
import type { Page } from '@/types'

export const SITE_NAME = 'Motoland Romania'
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000').replace(/\/+$/, '')
/** The company's own site, linked from the footer of every page. */
export const OFFICIAL_URL = 'https://moto-land.ro/'

/** Defaults for every page. */
export const baseMetadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: SITE_NAME,
  // An unofficial prototype under a real company's name: never indexed.
  robots: { index: false, follow: false },
  icons: { icon: [{ url: '/favicon.svg', type: 'image/svg+xml' }] },
}

export const pageMetadata = ({ lang, key, title: name, hero, meta }: Page): Metadata => {
  const title = key === 'home' ? (meta.title ?? SITE_NAME) : `${meta.title ?? name} | ${SITE_NAME}`
  const url = href(lang, key)
  return {
    title,
    description: meta.description,
    alternates: { canonical: url, languages: Object.fromEntries(LANGS.map((l) => [l, href(l, key)])) },
    openGraph: {
      type: 'website',
      siteName: SITE_NAME,
      locale: UI[lang].locale,
      title,
      description: meta.description,
      url,
      images: hero.image ? [{ url: hero.image.url, width: hero.image.width, height: hero.image.height }] : undefined,
    },
  }
}
