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
      images: ['https://www.centrulculturaldeva.ro/wp-content/uploads/2026/02/Despre-noi-1024x678.jpg'],
    },
  }
}
