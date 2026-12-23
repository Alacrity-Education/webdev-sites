import type { Metadata } from 'next'
import firm from '../../content/globals/firm.json'
import type { Page } from '@/types'

export const SITE_NAME = `${firm.name} ${firm.city}`
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000').replace(/\/+$/, '')

export const pageMetadata = ({ slug, title, meta }: Page): Metadata => {
  const home = slug === 'home'
  const path = home ? '/' : `/${slug}`
  const full = home ? meta.title! : `${meta.title ?? title} | ${SITE_NAME}`
  const { description } = meta
  return {
    title: full,
    description,
    alternates: { canonical: path },
    openGraph: { type: 'website', siteName: SITE_NAME, locale: 'ro_RO', title: full, description, url: path, images: ['/share.png'] },
  }
}
