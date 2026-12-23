import type { Metadata } from 'next'
import { address, getPages } from '@/data/site'
import type { Page } from '@/types'

export const SITE_NAME = 'ITALMARCO Oradea'
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000').replace(/\/+$/, '')

const LOCALE = { ro: 'ro_RO', it: 'it_IT', fr: 'fr_FR', en: 'en_GB' }

export const baseMetadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  // An unofficial prototype under a real company's name: never indexed.
  robots: { index: false, follow: false },
  icons: { icon: [{ url: '/favicon.svg', type: 'image/svg+xml' }] },
  twitter: { card: 'summary_large_image' },
}

export const pageMetadata = async (page: Page): Promise<Metadata> => {
  const url = address(page)
  const title = page.slug ? `${page.meta.title ?? page.title} | ${SITE_NAME}` : page.meta.title!
  const { description } = page.meta
  const same = (await getPages()).filter((p) => p.key === page.key)
  return {
    ...baseMetadata,
    title,
    description,
    alternates: { canonical: url, languages: Object.fromEntries(same.map((p) => [p.lang, address(p)])) },
    openGraph: { type: 'website', siteName: SITE_NAME, locale: LOCALE[page.lang], title, description, url, images: ['/og.png'] },
  }
}
