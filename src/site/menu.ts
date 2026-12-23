import type { MenuItem } from '@/components/SiteMenu'

/** The firm's own menu is flat: same items, same order. Its privacy page is linked in the footer. */
export const menu: MenuItem[] = [
  { label: 'ITP', href: '/itp' },
  { label: 'Cerere ofertă', href: '/cerere-oferta' },
  { label: 'Service auto', href: '/service-auto' },
  { label: 'Galerie foto', href: '/galerie-foto' },
  { label: 'Localizare magazin', href: '/cerere-oferta#magazin' },
  { label: 'Despre noi', href: '/despre-noi' },
]
export const contact = { label: 'Telefoane', href: '/despre-noi#telefoane' }
