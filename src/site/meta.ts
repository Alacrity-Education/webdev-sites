import type { Metadata } from 'next'
import { SITE_NAME } from './nav'

export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000').replace(
  /\/+$/,
  '',
)

export const pageMeta = (path: string, title: string | null, description: string): Metadata => {
  const full = title ? `${title} | ${SITE_NAME}` : SITE_NAME
  return {
    title: full,
    description,
    alternates: { canonical: path },
    openGraph: {
      title: full,
      description,
      url: path,
      siteName: SITE_NAME,
      locale: 'ro_RO',
      type: 'website',
      images: ['/images/share.jpg'],
    },
  }
}
