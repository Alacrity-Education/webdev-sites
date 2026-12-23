import { EASYAWB } from '@content/company'
import type { MenuItem } from '@/components/SiteMenu'

/** The six items of the official menu, in its order, then the waybill app from its top bar. */
export const pages: MenuItem[] = [
  { label: 'Acoperire', href: '/acoperire' },
  { label: 'Servicii', href: '/servicii' },
  { label: 'Tarife', href: '/tarife' },
  { label: 'Contact', href: '/contact' },
  { label: 'Cariere', href: '/cariere' },
  { label: 'Despre noi', href: '/despre-noi' },
]
export const menu: MenuItem[] = [...pages, { label: 'EasyAWB', href: EASYAWB, external: true }]
