import type { Metadata } from 'next'
import { SITE_NAME } from './facts'

export const pageMeta = (path: string, title: string | null, description: string): Metadata => {
  const full = title ? `${title} | Fundația „Speranța” Târgu Neamț` : `${SITE_NAME}, Târgu Neamț`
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
      images: ['/images/1-sediu-960.webp'],
    },
  }
}
