import type { Metadata } from 'next'
import type { Page } from '@/types'

export const SITE_NAME = 'Funeris'
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000').replace(/\/+$/, '')
/** The company's own site, linked from the footer of every page. */
export const OFFICIAL_URL = 'https://funeris.ro/'

/** "0722 564 439" → "tel:+40722564439" */
export const tel = (phone: string) => `tel:+4${phone.replace(/\D/g, '')}`

/** A prepared message: the visitor completes the lines. */
export const askHref = (email: string, model?: string) => {
  const subject = model ? `Cerere de preț: ${model}` : 'Cerere de ofertă'
  const body = [
    'Bună ziua,',
    '',
    `Model sau tip de piatră: ${model ?? ''}`,
    'Localitatea și cimitirul: ',
    'Simplu sau dublu: ',
    'Accesorii și gravură: ',
    'Telefon: ',
  ].join('\r\n')
  return `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
}

export const pageMetadata = (page: Pick<Page, 'slug' | 'title' | 'meta'>): Metadata => {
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
