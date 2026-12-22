import type { Metadata } from 'next'
import { getTexts } from '@/data/site'
import { href, LANGS, type Lang, type PageKey } from './i18n'

export const SITE_NAME = 'Pizza Drăguș'
const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000').replace(/\/+$/, '')

/** Defaults for every page. */
export const baseMetadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: SITE_NAME,
  // An unofficial prototype under a real company's name: never indexed.
  robots: { index: false, follow: false },
  icons: { icon: [{ url: '/favicon.svg', type: 'image/svg+xml' }] },
}

export const pageMetadata = async (key: PageKey, lang: Lang): Promise<Metadata> => {
  const t = await getTexts(lang)
  const title = key === 'home' ? t.home.metaTitle : `${t.pages[key].title} | ${SITE_NAME}`
  const description = key === 'home' ? t.home.metaDescription : t.pages[key].description
  return {
    title,
    description,
    alternates: { canonical: href(key, lang), languages: Object.fromEntries(LANGS.map((l) => [l, href(key, l)])) },
    openGraph: {
      type: 'website',
      siteName: SITE_NAME,
      locale: { ro: 'ro_RO', en: 'en_GB', de: 'de_DE' }[lang],
      title,
      description,
      url: href(key, lang),
      images: [{ url: '/pizza-dragus-og.png', width: 1200, height: 630 }],
    },
  }
}
