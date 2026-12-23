import type { Metadata } from 'next'

export type Lang = 'ro' | 'en'
/** Picks the text of the page's language: const t = tr(lang); t('Contact', 'Contact') */
export const tr = (lang: Lang) => <T,>(ro: T, en: T): T => (lang === 'ro' ? ro : en)

/** One table for all addresses, so the language switch leads to the same page. */
export const paths = {
  home: { ro: '/', en: '/en' },
  about: { ro: '/despre-noi', en: '/en/about-us' },
  contact: { ro: '/contact', en: '/en/contact' },
  transport: { ro: '/transport', en: '/en/transportation' },
  service: { ro: '/service', en: '/en/truck-service' },
  gallery: { ro: '/galerie-foto', en: '/en/photo-gallery' },
  shop: { ro: '/magazin-piese-auto', en: '/en/auto-parts-store' },
  importer: { ro: '/importator-piese-auto', en: '/en/auto-parts-importer' },
  vic: { ro: '/carrocerias-vic', en: '/en/carrocerias-vic' },
} as const
export type PageKey = keyof typeof paths

export const meta = (lang: Lang, key: PageKey, title: string, description: string): Metadata => ({
  title: key === 'home' ? { absolute: title } : title,
  description,
  alternates: { canonical: paths[key][lang], languages: { ro: paths[key].ro, en: paths[key].en } },
  openGraph: {
    type: 'website', siteName: 'Manolo', locale: lang === 'ro' ? 'ro_RO' : 'en_GB', title, description, url: paths[key][lang],
    images: [{ url: '/brand/share.jpg', width: 1200, height: 630 }],
  },
})
