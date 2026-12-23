import type { Metadata } from 'next'

export const SITE_NAME = 'Valvery'
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000').replace(/\/+$/, '')
/** The company's own site, linked from the footer of every page. */
export const OFFICIAL_URL = 'https://valvery.ro/'

export const MAIL = 'office@valvery.ro'
/** In the order of the company's contact page. */
export const PHONES = [
  { text: '0770\u00a0204\u00a0079', href: 'tel:+40770204079' },
  { text: '0721\u00a0126\u00a0677', href: 'tel:+40721126677' },
  { text: '0771\u00a0776\u00a0954', href: 'tel:+40771776954' },
] as const

/** Defaults for every page. */
export const baseMetadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: SITE_NAME,
  // An unofficial prototype under a real company's name: never indexed.
  robots: { index: false, follow: false },
  icons: { icon: [{ url: '/favicon.svg', type: 'image/svg+xml' }] },
}

export const pageMetadata = (page: { slug: string; title: string; meta: { title?: string; description: string } }): Metadata => {
  const path = page.slug === 'home' ? '/' : `/${page.slug}`
  const title = page.slug === 'home' ? (page.meta.title ?? SITE_NAME) : `${page.meta.title ?? page.title} | ${SITE_NAME}`
  const { description } = page.meta
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { type: 'website', siteName: SITE_NAME, locale: 'ro_RO', title, description, url: path, images: [{ url: '/valvery-cutie.png', width: 1200, height: 630, alt: 'O cutie de carton desfășurată, cu sigla Valvery, desen' }] },
  }
}
