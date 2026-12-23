import type { Metadata } from 'next'
import type { Lang } from '@/types'

export const SITE_NAME = 'Reacto'
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000').replace(/\/+$/, '')
/** The company's own site, linked from the footer of every page. */
export const OFFICIAL_URL = 'https://reacto.ro/'

/** Defaults for every page. */
export const baseMetadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: SITE_NAME,
  // An unofficial prototype under a real company's name: never indexed.
  robots: { index: false, follow: false },
  icons: { icon: [{ url: '/favicon.svg', type: 'image/svg+xml' }] },
}

export const path = (slug: string) => (slug === 'home' ? '/' : `/${slug}`)

/** `slug` and `pair` are addresses without the first slash; "home" is the Romanian front page. */
export const metadataFor = (m: { lang: Lang; slug: string; pair: string; title: string; whole?: boolean; description: string }): Metadata => {
  const title = m.whole ? m.title : `${m.title} | ${SITE_NAME}`
  const [ro, hu] = m.lang === 'ro' ? [m.slug, m.pair] : [m.pair, m.slug]
  return {
    title,
    description: m.description,
    alternates: { canonical: path(m.slug), languages: { ro: path(ro), hu: path(hu) } },
    openGraph: {
      type: 'website',
      siteName: SITE_NAME,
      locale: m.lang === 'ro' ? 'ro_RO' : 'hu_HU',
      title,
      description: m.description,
      url: path(m.slug),
      images: [{ url: '/reacto-atelier.jpg', width: 1200, height: 630, alt: m.lang === 'ro' ? 'Atelierul de croitorie Reacto' : 'A Reacto varrodája' }],
    },
  }
}
