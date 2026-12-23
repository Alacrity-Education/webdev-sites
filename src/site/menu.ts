import type { MenuItem, MenuLink } from '@/components/SiteMenu'

/** Same items and order as on apazol.ro, where the menu has no groups. */
export const menu: MenuItem[] = [
  { label: 'Acasă', href: '/' },
  { label: 'Despre', href: '/despre' },
  { label: 'Servicii', href: '/servicii' },
  { label: 'Certificări', href: '/certificari' },
  { label: 'Portofoliu', href: '/portofoliu' },
]
export const contact: MenuLink = { label: 'Contact', href: '/contact' }
