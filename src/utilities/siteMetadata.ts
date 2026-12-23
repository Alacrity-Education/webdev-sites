import type { Metadata } from 'next'
import type { Page } from '@/types'

export const SITE_NAME = 'Porta Ges'
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000').replace(/\/+$/, '')
/** The company's own site, linked from the footer of every page. */
export const OFFICIAL_URL = 'https://portages.ro/'

const SHARE_IMAGE = `${OFFICIAL_URL}uploaded_files/Catalog/e32675e2-2d89-46e1-b06c-fce8a400599b.jpg`
const shareImage = { url: SHARE_IMAGE, width: 1600, height: 1200, alt: 'Două uși de garaj cu aspect de lemn' }

/** Defaults for every page; the 404 page has only these. */
export const baseMetadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: SITE_NAME,
  // An unofficial prototype under a real company's name: never indexed.
  robots: { index: false, follow: false },
  icons: { icon: [{ url: '/favicon.svg', type: 'image/svg+xml' }] },
  openGraph: { type: 'website', siteName: SITE_NAME, locale: 'ro_RO', images: [shareImage] },
}

export const pageMetadata = (page: Page): Metadata => {
  const home = page.slug === 'home'
  const path = home ? '/' : `/${page.slug}`
  const title = home ? page.meta.title! : `${page.meta.title ?? page.title} | ${SITE_NAME}`
  const { description } = page.meta
  return {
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
      images: [shareImage],
    },
  }
}
