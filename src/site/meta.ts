import type { Metadata } from 'next'
import { NAME } from './facts'
import type { Lang } from './content'

export const base: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'),
  robots: { index: false, follow: false },
  icons: { icon: '/icon.svg' },
}

export const pageMeta = (
  path: string,
  title: string | null,
  description: string,
  lang: Lang = 'ro',
  image = '/images/1-urs-960.webp',
): Metadata => {
  const full = title ? `${title} | ACDB` : `ACDB – ${NAME}`
  return {
    title: full,
    description,
    alternates: { canonical: path },
    robots: { index: false, follow: false },
    openGraph: {
      title: full,
      description,
      url: path,
      siteName: 'ACDB',
      locale: lang === 'ro' ? 'ro_RO' : 'en_GB',
      type: 'website',
      images: [image],
    },
  }
}
