import type { MenuItem } from '@/components/SiteMenu'

/** The five items of the original menu, in its order. "Servicii" leads to three pages there, so it is a group here. */
export const menu: MenuItem[] = [
  { label: 'Acasă', href: '/' },
  { label: 'Despre noi', href: '/despre-noi' },
  {
    label: 'Servicii',
    children: [
      { label: 'Toate serviciile', href: '/servicii' },
      { label: 'Transport rutier de marfă', href: '/servicii#transport' },
      { label: 'Logistică și manipulare', href: '/servicii#logistica' },
      { label: 'Service auto', href: '/servicii#service' },
    ],
  },
  { label: 'Parc auto', href: '/parc-auto' },
  { label: 'Contact', href: '/contact' },
]
