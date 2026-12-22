import type { MenuItem } from '@/components/SiteMenu'
import { services } from './services'

/** The groups, order and labels of the menu on http://www.imaxim.ro/. */
export const menu: MenuItem[] = [
  { label: 'Despre noi', href: '/despre-noi' },
  {
    label: 'Servicii',
    children: [
      { label: 'Toate serviciile', href: '/servicii' },
      ...services.map((s) => ({ label: s.title, href: `/servicii#${s.id}` })),
    ],
  },
  { label: 'Detalii ITP', href: '/itp' },
  { label: 'Contact', href: '/contact' },
]
