import type { Metadata } from 'next'
import { getProjects, href, projectHref } from '@/data/site'
import { UI } from '@/i18n'
import type { Lang, Page } from '@/types'

export const SITE_NAME = 'EBC European Business Consult'
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000').replace(
  /\/+$/,
  '',
)
/** The firm's own site, linked from the footer of every page. */
export const OFFICIAL_URL = 'https://ebconsult.ro/'

const images = [{ url: '/og-ebconsult.png', width: 1200, height: 630 }]

export const siteMetadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: SITE_NAME,
  // An unofficial prototype under a real company's name: never indexed.
  robots: { index: false, follow: false },
  icons: { icon: [{ url: '/favicon.svg', type: 'image/svg+xml' }] },
  openGraph: { images },
  twitter: { card: 'summary_large_image' },
}

const metadataFor = (
  lang: Lang,
  url: string,
  other: string,
  title: string,
  description: string,
): Metadata => ({
  title,
  description,
  alternates: {
    canonical: url,
    languages: lang === 'ro' ? { ro: url, en: other } : { ro: other, en: url },
  },
  openGraph: {
    type: 'website',
    siteName: SITE_NAME,
    locale: lang === 'ro' ? 'ro_RO' : 'en_GB',
    title,
    description,
    url,
    images,
  },
})

export const pageMetadata = (page: Page): Metadata =>
  metadataFor(
    page.lang,
    href(page),
    page.other,
    page.meta.title ?? `${page.title} | ${SITE_NAME}`,
    page.meta.description,
  )

export const projectMetadata = async (lang: Lang, slug: string): Promise<Metadata> => {
  const p = (await getProjects()).find((x) => x.slug?.[lang] === slug)
  if (!p) return {}
  return metadataFor(
    lang,
    projectHref(p, lang)!,
    projectHref(p, lang === 'ro' ? 'en' : 'ro')!,
    `${p.title[lang]} | ${SITE_NAME}`,
    `${p.title[lang]}. ${UI[lang].beneficiary}: ${p.beneficiary[lang].join(', ')}.`,
  )
}
