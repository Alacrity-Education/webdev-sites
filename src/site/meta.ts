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
      images: [
        'https://filarmonica-valcea.ro/wp-content/uploads/2026/05/20260503_0062_CONCORDIA-1536x1025.jpg',
      ],
    },
  }
}
