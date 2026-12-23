import type { Metadata } from 'next'

export const SITE_NAME = 'Coffee Expert'
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000').replace(/\/+$/, '')
/** The company's own site, linked from the footer of every page. */
export const OFFICIAL_URL = 'https://coffee-expert.ro/'

/** Defaults for every page. */
export const baseMetadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: SITE_NAME,
  // An unofficial prototype under a real company's name: never indexed.
  robots: { index: false, follow: false },
  icons: { icon: [{ url: '/favicon.svg', type: 'image/svg+xml' }] },
}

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
    images: [{ url: '/images/distribuire.png', width: 1200, height: 630, alt: 'Coffee Expert: desen cu o ceașcă de cafea aburindă' }],
  },
  twitter: { card: 'summary_large_image' },
})

export const pageMetadata = (page: { slug: string; title: string; meta: { title?: string; description: string } }): Metadata =>
  page.slug === 'home'
    ? metadataFor('/', page.meta.title ?? SITE_NAME, page.meta.description)
    : metadataFor(`/${page.slug}`, `${page.meta.title ?? page.title} | ${SITE_NAME}`, page.meta.description)
