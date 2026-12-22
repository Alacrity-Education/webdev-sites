import type { MenuItem, MenuLink } from '@/components/SiteMenu'

/** The menu of infraplan.ro, in its order. It has no groups. */
export const menu: MenuItem[] = [
  { label: 'Acasă', href: '/' },
  { label: 'Servicii', href: '/servicii' },
  { label: 'Clienți', href: '/clienti' },
  { label: 'Despre', href: '/despre' },
  { label: 'Portofoliu', href: '/portofoliu' },
  { label: 'Contact', href: '/contact' },
]
/** On infraplan.ro this page is reached from a box beside the menu. */
export const callOuts: MenuLink = { label: 'Intervenții non-stop', href: '/interventii' }
