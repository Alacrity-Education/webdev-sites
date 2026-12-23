import type { Metadata } from 'next'
import { SITE_NAME } from './strings'

export const metadataOf = (title: string, description: string, url: string, locale = 'ro_RO'): Metadata => ({
  title,
  description,
  alternates: { canonical: url },
  openGraph: { type: 'website', siteName: SITE_NAME, locale, title, description, url, images: ['/og.jpg'] },
})
