import type { Metadata } from 'next'
import lab from '../../content/globals/lab.json'
import type { Page } from '@/types'

export const SITE_NAME = lab.name
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000').replace(/\/+$/, '')

export const pageMetadata = (page: Page): Metadata => {
  const home = page.slug === 'home'
  const path = home ? '/' : `/${page.slug}`
  const title = home ? page.meta.title! : `${page.meta.title ?? page.title} | ${SITE_NAME}`
  const { description } = page.meta
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { type: 'website', siteName: SITE_NAME, locale: 'ro_RO', title, description, url: path, images: [{ url: '/og-mondomedica.png', width: 1200, height: 630, alt: 'Mondomedica, analize medicale la Râmnicu Vâlcea' }] },
  }
}
