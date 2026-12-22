import type { Metadata } from 'next'
import { SITE_NAME, SITE_NAME_EN } from './nav'

export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000').replace(/\/+$/, '')

/** Shared by both root layouts. A redesign proposal under a real institution's name stays out of search. */
export const baseMeta: Metadata = {
  metadataBase: new URL(SITE_URL),
  robots: { index: false, follow: false },
  icons: { icon: [{ url: '/favicon.ico', sizes: '48x48' }, { url: '/icon.png', type: 'image/png' }] },
}

export const pageMeta = (
  path: string,
  title: string | null,
  description: string,
  lang: 'ro' | 'en' = 'ro',
): Metadata => {
  const site = lang === 'en' ? SITE_NAME_EN : SITE_NAME
  const full = title ? `${title} | ${site}` : site
  return {
    title: full,
    description,
    alternates: { canonical: path },
    openGraph: {
      title: full,
      description,
      url: path,
      siteName: site,
      locale: lang === 'en' ? 'en_GB' : 'ro_RO',
      type: 'website',
      images: ['https://www.teatrulalba.ro/wp-content/uploads/2023/03/Cover-site-1920x800-1-1024x427.jpg'],
    },
  }
}
