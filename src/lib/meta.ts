import type { Metadata } from 'next'

export const SITE_NAME = 'Biblioteca Orășenească „Gheorghe Ittu” Petrila'
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000').replace(/\/+$/, '')

export const metaFor = (args: { title: string; description: string; path: string }): Metadata => {
  const title = args.path === '/' ? args.title : `${args.title} | ${SITE_NAME}`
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
      images: [{ url: '/og.jpg', width: 1200, height: 630 }],
    },
    twitter: { card: 'summary_large_image' },
  }
}
