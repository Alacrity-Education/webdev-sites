import type { Metadata } from 'next'
import lab from '../../content/globals/lab.json'
import type { Page } from '@/types'

export const SITE_NAME = lab.name
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000').replace(/\/+$/, '')

/** "0235 311 864" → "tel:+40235311864" */
export const tel = (phone: string) => `tel:+4${phone.replace(/\D/g, '')}`

export const pageMetadata = (page: Page): Metadata => {
  const home = page.slug === 'home'
  const path = home ? '/' : `/${page.slug}`
  const title = home ? page.meta.title! : `${page.meta.title ?? page.title} | ${SITE_NAME}`
  const { description } = page.meta
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { type: 'website', siteName: SITE_NAME, locale: 'ro_RO', title, description, url: path, images: ['/og.png'] },
  }
}
