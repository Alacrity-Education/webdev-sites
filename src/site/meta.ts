import type { Metadata } from 'next'
import { SITE_NAME } from './facts'

export const pageMeta = (path: string, title: string | null, description: string): Metadata => {
  // Word joiners are for line breaks on the page; titles and descriptions do not need them.
  description = description.replaceAll('\u2060', '')
  const full = title ? `${title.replaceAll('\u2060', '')} | Tradiții Clujene` : SITE_NAME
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
        'https://traditiiclujene.ro/wp-content/uploads/2024/01/Biserica-de-lemn-CALNA_018-2023.09.27-NIC_6789-%C2%A9-Nicu-Cherciu-1024x684.jpg',
      ],
    },
  }
}
