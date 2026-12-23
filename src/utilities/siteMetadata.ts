import type { Metadata } from 'next'
import { getAddresses, pathOf } from '@/data/site'
import type { Page } from '@/types'

export const SITE_NAME = 'GMR'
export const COMPANY = 'SC GIOMARIO SRL'
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000').replace(/\/+$/, '')
/** The company's own site, linked from the footer of every page. */
export const OFFICIAL_URL = 'https://giomario.ro/'

const LOCALE = { ro: 'ro_RO', en: 'en_GB', it: 'it_IT' }

/** Defaults for every page. */
export const baseMetadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: `${SITE_NAME} | ${COMPANY}`,
  // An unofficial prototype under a real company's name: never indexed.
  robots: { index: false, follow: false },
  icons: { icon: [{ url: '/favicon.svg', type: 'image/svg+xml' }] },
}

export const pageMetadata = async (page: Page): Promise<Metadata> => {
  const path = pathOf(page)
  const title = `${page.meta.title ?? page.title} | ${SITE_NAME}`
  const { description } = page.meta
  const languages = (await getAddresses()).find((a) => a[page.lang] === path)
  return {
    title,
    description,
    alternates: { canonical: path, languages },
    openGraph: { type: 'website', siteName: `${SITE_NAME}, ${COMPANY}`, locale: LOCALE[page.lang], title, description, url: path, images: [{ url: '/images/share.png', width: 1200, height: 630 }] },
  }
}
