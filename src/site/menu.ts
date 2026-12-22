import type { MenuItem } from '@/components/SiteMenu'

/** The firm's own menu is flat; same items, same order. "Programare online" is the button in the header. */
export const menu: MenuItem[] = [
  { label: 'Acasă', href: '/' },
  { label: 'Despre noi', href: '/despre-noi' },
  { label: 'Proiect POSCCE', href: '/proiect-poscce' },
  { label: 'Magazin online', href: '/cere-oferta#magazin' },
  { label: 'Cere ofertă', href: '/cere-oferta' },
  { label: 'Contact', href: '/contact' },
]
export const booking = { label: 'Programare online', href: '/programare' }
