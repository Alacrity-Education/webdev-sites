import type { Metadata } from 'next'

import { T, type Lang } from './i18n'

export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000').replace(/\/+$/, '')

type Args = { title: string; description: string; lang: Lang; paths: Record<Lang, string>; home?: boolean }

export const metaFor = ({ title: own, description, lang, paths, home }: Args): Metadata => {
  const title = home ? own : `${own} | ${T[lang].name}`
  return {
    title,
    description,
    alternates: { canonical: paths[lang], languages: paths },
    openGraph: {
      title,
      description,
      url: paths[lang],
      siteName: T[lang].name,
      locale: { hu: 'hu_HU', ro: 'ro_RO', en: 'en_GB' }[lang],
      type: 'website',
      images: [{ url: '/og.jpg', width: 1200, height: 630 }],
    },
    twitter: { card: 'summary_large_image' },
  }
}
