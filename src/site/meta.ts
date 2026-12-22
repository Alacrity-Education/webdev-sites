import type { Metadata } from 'next'

import { SITE } from './links'

export const page = (title: string, description: string, image?: string): Metadata => ({
  title: `${title} | ${SITE}`,
  description,
  openGraph: { title, description, siteName: SITE, locale: 'ro_RO', type: 'website', images: [image ?? '/brand/og.jpg'] },
})
