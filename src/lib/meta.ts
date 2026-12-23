import type { Metadata, Viewport } from 'next'

import { NAME } from '@content/company'
import { T } from '@content/text'
import { LANGS, PATHS, type Lang, type Page } from './i18n'

export const viewport: Viewport = { themeColor: '#0b5130' }
const LOCALE: Record<Lang, string> = { ro: 'ro_RO', hu: 'hu_HU', en: 'en_GB' }

export const siteMetadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'),
  icons: { icon: '/brand/favicon.svg' },
}
export function pageMetadata(lang: Lang, page: Page): Metadata {
  const [name, description] = T[lang].meta[page]
  const title = page === 'home' ? name : `${name} | ${NAME}`
  const languages = Object.fromEntries(LANGS.flatMap((l) => (PATHS[l][page] ? [[l, PATHS[l][page]!]] : [])))
  return {
    title,
    description,
    alternates: { canonical: PATHS[lang][page], languages },
    openGraph: {
      title, description, type: 'website', siteName: NAME, locale: LOCALE[lang], url: PATHS[lang][page],
      images: [{ url: '/images/volvo-hr54min-og.jpg', width: 1200, height: 630, alt: T[lang].photoAlt('Volvo FH 460', T[lang].colours.green, 'HR-54-MIN') }],
    },
  }
}
