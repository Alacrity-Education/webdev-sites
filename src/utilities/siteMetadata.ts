import type { Metadata } from 'next'

export const SITE_NAME = 'Invento Art Design'
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000').replace(/\/+$/, '')
/** The company's own site, linked from the footer of every page. */
export const OFFICIAL_URL = 'https://www.inventoartdesign.ro/'

/** "0723 296 071" → "tel:+40723296071" */
export const tel = (phone: string) => `tel:+4${phone.replace(/\D/g, '')}`

export const metadataFor = (path: string, title: string, description: string): Metadata => ({
  title,
  description,
  alternates: { canonical: path },
  openGraph: { type: 'website', siteName: SITE_NAME, locale: 'ro_RO', title, description, url: path, images: ['/og.jpg'] },
})
