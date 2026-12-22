import type { Metadata } from 'next'
import { SITE_NAME, type Lang, type Two } from './i18n'

export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000').replace(
  /\/+$/,
  '',
)

export const pageMeta = (
  lang: Lang,
  path: Two,
  title: string | null,
  description: string,
  image = '/images/2-teatru-scena-800.webp',
): Metadata => {
  const full = title ? `${title} | ${SITE_NAME[lang]}` : SITE_NAME[lang]
  return {
    title: full,
    description,
    alternates: { canonical: path[lang], languages: { ro: path.ro, hu: path.hu } },
    robots: { index: false, follow: false },
    openGraph: {
      title: full,
      description,
      url: path[lang],
      siteName: SITE_NAME[lang],
      locale: lang === 'ro' ? 'ro_RO' : 'hu_HU',
      type: 'website',
      images: [image],
    },
  }
}
