import type { MenuItem } from '@/components/SiteMenu'
import { LANGS, T, type Lang, type PageId } from '@content/texts'
import type { Metadata } from 'next'

import { ROUTES } from './addresses'

export { ROUTES }

export const PAGES = Object.keys(ROUTES) as PageId[]
/** The four items of the original menu, in its order; it has no groups. */
export const menu = (l: Lang): MenuItem[] => PAGES.map((p) => ({ label: T[l].menu[p], href: ROUTES[p][l] }))

const LOCALE = { ro: 'ro_RO', en: 'en_GB', de: 'de_DE' }
export const meta = (l: Lang, p: PageId): Metadata => {
  const t = p === 'home' ? T[l].home.title : `${T[l][p].title} | MG TRANS Sibiu`
  const description = T[l][p].description
  return {
    metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'),
    title: t,
    description,
    icons: { icon: '/brand/favicon.svg' },
    alternates: { canonical: ROUTES[p][l], languages: Object.fromEntries(LANGS.map((x) => [x, ROUTES[p][x]])) },
    openGraph: { type: 'website', locale: LOCALE[l], siteName: 'MG TRANS', title: t, description, url: ROUTES[p][l], images: [{ url: `/brand/share-${l}.png`, width: 1200, height: 630 }] },
  }
}
