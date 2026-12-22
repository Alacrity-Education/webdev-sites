import { words } from '@content/site'
import { phone } from '@content/contact'
import type { MenuGroup, MenuItem, MenuLink } from '@/components/SiteMenu'

import { product } from './content'
import { href, type Lang, type PageKey } from './routes'

/** Sections of the page that holds sealants, handles and mosquito nets. */
export const ANCHORS = {
  sealants: { hu: 'tomitok', ro: 'etansare', en: 'sealants' },
  handles: { hu: 'kilincsek', ro: 'manere', en: 'handles' },
  nets: { hu: 'szunyoghalok', ro: 'plase', en: 'nets' },
} as const

/** The product tree in the order of the official website. */
export const WINDOWS: PageKey[] = ['tiltTurn', 'tiltSlide', 'liftSlide']
export const DOORS: PageKey[] = ['entrance', 'interior', 'hinges', 'cylinders']

export const link = (key: PageKey, lang: Lang): MenuLink => ({ label: product(key, lang).name, href: href(key, lang) })
export const part = (key: keyof typeof ANCHORS, lang: Lang): MenuLink => ({ label: words(lang)[key], href: href('more', lang, ANCHORS[key][lang]) })

export const productMenu = (lang: Lang): (MenuLink | MenuGroup)[] => {
  const w = words(lang)
  return [
    { label: w.allProducts, href: href('products', lang) },
    { label: w.windows, children: WINDOWS.map((k) => link(k, lang)) },
    { label: w.doors, children: DOORS.map((k) => link(k, lang)) },
    link('weatherBars', lang),
    part('sealants', lang),
    part('handles', lang),
    link('shutters', lang),
    link('screws', lang),
    part('nets', lang),
  ]
}

export const menu = (lang: Lang): { items: MenuItem[]; cta: MenuLink } => {
  const w = words(lang)
  return {
    items: [
      { label: w.products, children: productMenu(lang) },
      { label: w.catalogues, href: href('catalogues', lang) },
      { label: w.about, href: href('about', lang) },
    ],
    cta: { label: phone.show.replaceAll(' ', ' '), href: `tel:${phone.tel}` },
  }
}
