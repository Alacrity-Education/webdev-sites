import type { Metadata } from 'next'
import type { Page } from '@/types'

export const SITE_NAME = 'Mobila Kafeti'
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000').replace(/\/+$/, '')
/** The company's own site, linked from the footer of every page. */
export const OFFICIAL_URL = 'https://www.kafeti.ro/'

const digits = (phone: string) => `4${phone.replace(/\D/g, '')}`
/** "0749 015 033" → "tel:+40749015033" */
export const tel = (phone: string) => `tel:+${digits(phone)}`
/** A WhatsApp conversation with the message already written; the visitor sends it. */
export const whatsapp = (phone: string, text: string) => `https://wa.me/${digits(phone)}?text=${encodeURIComponent(text)}`

export const pageMetadata = (page: Page): Metadata => {
  const home = page.slug === 'home'
  const path = home ? '/' : `/${page.slug}`
  const title = home ? page.meta.title! : `${page.meta.title ?? page.title} | ${SITE_NAME}`
  const { description } = page.meta
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { type: 'website', siteName: SITE_NAME, locale: 'ro_RO', title, description, url: path, images: ['/og.jpg'] },
  }
}
