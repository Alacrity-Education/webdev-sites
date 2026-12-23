import type { MenuItem, MenuLink } from './SiteMenu'

/** The "Catalog produse" and "Mărci produse" lists that stand beside every page of the official site. */
export const CATALOGUE: MenuLink[] = [
  { label: 'Sicrie complet echipate', href: '/sicrie-complet-echipate' },
  { label: 'Respete sicriu', href: '/respete-sicriu' },
  { label: 'Mânere sicriu', href: '/manere-sicriu' },
  { label: 'Marca Kupola Stejar', href: '/sicriu-kupola-stejar' },
]
/** The bar of the official site, in its order, with the catalogue as a group. */
export const MENU: MenuItem[] = [
  { label: 'Prima pagină', href: '/' },
  { label: 'Cine suntem', href: '/cine-suntem' },
  { label: 'Catalog produse', children: CATALOGUE },
  { label: 'Lichidări de stoc', href: '/lichidari-stoc' },
  { label: 'Oferte speciale', href: '/oferte-speciale' },
  { label: 'Cum comand', href: '/cum-comand' },
  { label: 'Contact', href: '/contact' },
]
