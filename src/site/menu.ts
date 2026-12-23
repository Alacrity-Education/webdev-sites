import type { MenuItem } from '@/components/SiteMenu'
import { services } from './services'

/** The groups, order and labels of the menu on https://www.rollserv.ro/. */
export const menu: MenuItem[] = [
  { label: 'Acasă', href: '/' },
  {
    label: 'Servicii',
    children: [
      { label: 'Toate serviciile', href: '/servicii' },
      ...services.map((s) => ({ label: s.title, href: s.href })),
    ],
  },
  {
    label: 'Magazin piese',
    children: [
      { label: 'Piese noi', href: '/piese' },
      { label: 'Piese din dezmembrări', href: '/piese#dezmembrari' },
      { label: 'Cum comandați', href: '/piese#comanda' },
    ],
  },
  { label: 'Jurnal service', href: '/jurnal' },
  { label: 'Contact', href: '/contact' },
]
export const booking = { label: 'Programare', href: '/contact#programare' }
