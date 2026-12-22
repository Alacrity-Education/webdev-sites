import type { Metadata } from 'next'
import type { Lang, Page } from '@/types'

export const SITE_NAME = 'Tibsil'
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000').replace(/\/+$/, '')
/** The company's own site, linked from the footer of every page. */
export const OFFICIAL_URL: Record<Lang, string> = { ro: 'https://www.tibsil.ro/', hu: 'https://www.tibsil.ro/hu/' }

/** "0744 596 617" → "tel:+40744596617" */
export const tel = (phone: string) => `tel:+4${phone.replace(/\D/g, '')}`

export const pathOf = ({ lang, slug }: Pick<Page, 'lang' | 'slug'>) =>
  `${lang === 'hu' ? '/hu' : ''}${slug === 'home' ? '' : `/${slug}`}` || '/'

export const pageMetadata = (page: Page): Metadata => {
  const path = pathOf(page)
  const title = page.slug === 'home' ? page.meta.title! : `${page.meta.title ?? page.title} | ${SITE_NAME}`
  const { description } = page.meta
  const [ro, hu] = page.lang === 'ro' ? [path, page.other] : [page.other, path]
  return {
    title,
    description,
    alternates: { canonical: path, languages: { ro, hu } },
    openGraph: { type: 'website', siteName: SITE_NAME, locale: page.lang === 'ro' ? 'ro_RO' : 'hu_HU', title, description, url: path },
  }
}

export const baseMetadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: SITE_NAME,
  // An unofficial prototype under a real company's name: never indexed.
  robots: { index: false, follow: false },
  icons: { icon: [{ url: '/favicon.svg', type: 'image/svg+xml' }] },
}
