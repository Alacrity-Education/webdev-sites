import type { Metadata } from 'next'
import type { Page } from '@/types'

export const SITE_NAME = 'Intact Serv Brăila'
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000').replace(/\/+$/, '')

export const baseMetadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  // An unofficial prototype under a real company's name: never indexed.
  robots: { index: false, follow: false },
  icons: { icon: [{ url: '/favicon.svg', type: 'image/svg+xml' }] },
  twitter: { card: 'summary_large_image' },
  openGraph: { images: ['/intactserv-share.png'] },
}

export const pageMetadata = ({ lang, slug, title, meta }: Page): Metadata => {
  const home = slug === 'home'
  const path = lang === 'en' ? '/en' : home ? '/' : `/${slug}`
  const full = home ? meta.title! : `${meta.title ?? title} | ${SITE_NAME}`
  const { description } = meta
  return {
    ...baseMetadata,
    title: full,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: 'website',
      siteName: SITE_NAME,
      locale: lang === 'ro' ? 'ro_RO' : 'en_GB',
      title: full,
      description,
      url: path,
      images: ['/intactserv-share.png'],
    },
  }
}
