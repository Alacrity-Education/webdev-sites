import type { Metadata } from 'next'
import type { Media } from '@/types'

export const SITE_NAME = 'Asociația Kogayon'
export const SITE_TAGLINE = 'natură și ecoturism în jurul Parcului Național Buila-Vânturarița'
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000').replace(/\/+$/, '')
/** The organisation's own site, linked from the footer of every page. */
export const OFFICIAL_URL = 'https://kogayon.ro'
const OG_IMAGE = '/og.jpg'

/** Prototype: kept out of search engines, like the X-Robots-Tag header scripts/build.sh writes. */
export const baseMetadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  robots: { index: false, follow: false },
  icons: { icon: [{ url: '/favicon.svg', type: 'image/svg+xml' }, { url: '/favicon.ico', sizes: '32x32' }] },
  twitter: { card: 'summary_large_image' },
}

export const pageMetadata = (args: {
  title?: string
  description: string
  path: string
  image?: Media
  locale?: string
}): Metadata => {
  const title = args.title
    ? args.title.includes('Kogayon')
      ? args.title
      : `${args.title} | ${SITE_NAME}`
    : `${SITE_NAME}: ${SITE_TAGLINE}`
  return {
    title,
    description: args.description,
    alternates: { canonical: args.path },
    openGraph: {
      type: 'website',
      siteName: SITE_NAME,
      locale: args.locale ?? 'ro_RO',
      title,
      description: args.description,
      url: args.path,
      images: [{ url: args.image?.url ?? OG_IMAGE }],
    },
  }
}
