import type { Metadata } from 'next'
import company from '../../content/globals/company.json'
import type { Page } from '@/types'

export const SITE_NAME = `${company.name} ${company.city}`
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000').replace(/\/+$/, '')

/** `path` is the address, `title` the page's own title without the site's name. */
export const metadataFor = (path: string, title: string, description: string): Metadata => ({
  title,
  description,
  alternates: { canonical: path },
  openGraph: { type: 'website', siteName: SITE_NAME, locale: 'ro_RO', title, description, url: path, images: ['/og.png'] },
})

export const pageMetadata = ({ slug, title, meta }: Page): Metadata =>
  slug === 'home'
    ? metadataFor('/', meta.title!, meta.description)
    : metadataFor(`/${slug}`, `${meta.title ?? title} | ${SITE_NAME}`, meta.description)
