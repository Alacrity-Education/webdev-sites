import type { Metadata } from 'next'

export const SITE_NAME = 'Biblioteca Județeană „Marin Preda” Teleorman'
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000').replace(/\/+$/, '')

export const metaFor = (args: { title: string; description: string; path: string; image?: string }): Metadata => {
  const title = args.path === '/' ? args.title : `${args.title} | Biblioteca Județeană Teleorman`
  return {
    title,
    description: args.description,
    alternates: { canonical: args.path },
    openGraph: {
      title,
      description: args.description,
      url: args.path,
      siteName: SITE_NAME,
      locale: 'ro_RO',
      type: 'website',
      images: [{ url: args.image ?? '/og.jpg' }],
    },
    twitter: { card: 'summary_large_image' },
  }
}
