import type { MenuItem, MenuLink } from '@/components/SiteMenu'

export const services: MenuLink[] = [
  { label: 'Soluții de depozitare', href: '/servicii#depozitare' },
  { label: 'Transport maritim', href: '/servicii#maritim' },
  { label: 'Transport rutier', href: '/servicii#rutier' },
  { label: 'Transport aerian', href: '/servicii#aerian' },
]
export const menu: MenuItem[] = [
  { label: 'Acasă', href: '/' },
  { label: 'Servicii', children: [{ label: 'Toate serviciile', href: '/servicii' }, ...services] },
  { label: 'Contact', href: '/contact' },
]
export const cta: MenuLink = { label: 'Obține o cotație', href: '/cotatie' }
