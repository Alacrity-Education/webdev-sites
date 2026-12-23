import type { MenuItem } from '@/components/SiteMenu'

/** The menu of http://msamotors.ro/: five pages, same order, no groups. */
export const menu: MenuItem[] = [
  { label: 'Despre noi', href: '/despre-noi' },
  { label: 'Produse', href: '/produse' },
  { label: 'Servicii', href: '/servicii' },
  { label: 'Download', href: '/download' },
  { label: 'Contact', href: '/contact' },
]
