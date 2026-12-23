import type { Metadata } from 'next'
import type { Page } from '@/types'

export const SITE_NAME = 'Energo Proiect Consult'
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000').replace(
  /\/+$/,
  '',
)
/** The firm's own site, linked from the footer of every page. */
export const OFFICIAL_URL = 'https://energoproiectconsult.ro/'

export const metadataFor = (path: string, title: string, description: string): Metadata => ({
  title,
  description,
  alternates: { canonical: path },
  openGraph: {
    type: 'website',
    siteName: SITE_NAME,
    locale: 'ro_RO',
    title,
    description,
    url: path,
    images: ['/og-energoproiectconsult.jpg'],
  },
})

export const pageMetadata = (page: Page): Metadata =>
  page.slug === 'home'
    ? metadataFor('/', page.meta.title!, page.meta.description)
    : metadataFor(
        `/${page.slug}`,
        `${page.meta.title ?? page.title} | ${SITE_NAME}`,
        page.meta.description,
      )
