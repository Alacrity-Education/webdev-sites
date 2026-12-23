import type { Metadata } from 'next'
import { getPages, pathOf } from '@/data/site'
import type { Page } from '@/types'

export const SITE_NAME = 'Electro Exim'
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000').replace(/\/+$/, '')
/** The company's own site, linked from the footer of every page. */
export const OFFICIAL_URL = 'https://electroexim.ro/'

/** Defaults for every page. */
export const baseMetadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: SITE_NAME,
  // An unofficial prototype under a real company's name: never indexed.
  robots: { index: false, follow: false },
  icons: { icon: [{ url: '/favicon.svg', type: 'image/svg+xml' }] },
}

export const pageMetadata = async (page: Page): Promise<Metadata> => {
  const path = pathOf(page)
  const title = page.slug ? `${page.meta.title} | ${SITE_NAME}` : page.meta.title
  const { description } = page.meta
  const twins = (await getPages()).filter((p) => p.key === page.key)
  return {
    title,
    description,
    alternates: { canonical: path, languages: Object.fromEntries(twins.map((p) => [p.lang, pathOf(p)])) },
    openGraph: {
      type: 'website',
      siteName: SITE_NAME,
      locale: page.lang === 'ro' ? 'ro_RO' : 'en_GB',
      title,
      description,
      url: path,
      images: [{ url: '/electroexim-og.jpg', width: 1200, height: 630 }],
    },
  }
}
