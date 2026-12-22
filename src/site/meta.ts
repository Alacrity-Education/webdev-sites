import type { Metadata } from 'next'
import { SITE_NAME } from './facts'

export const pageMeta = (path: string, title: string | null, description: string): Metadata => {
  const full = title ? `${title} | ${SITE_NAME}` : SITE_NAME
  return {
    title: full,
    description,
    alternates: { canonical: path },
    robots: { index: false, follow: false },
    openGraph: {
      title: full,
      description,
      url: path,
      siteName: SITE_NAME,
      locale: 'ro_RO',
      type: 'website',
      images: ['/images/1-turnul-chindiei-960.webp'],
    },
  }
}
