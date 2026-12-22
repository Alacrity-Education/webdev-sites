import type { Metadata } from 'next'

import { SITE_NAME } from './site'

export const pageMeta = (path: string, title: string, description: string): Metadata => {
  const full = path === '/' ? `${SITE_NAME} | ${title}` : `${title} | ${SITE_NAME}`
  return {
    title: full,
    description,
    alternates: { canonical: path },
    openGraph: { type: 'website', locale: 'ro_RO', siteName: SITE_NAME, title: full, description, url: path, images: ['/og.png'] },
    twitter: { card: 'summary_large_image' },
  }
}
