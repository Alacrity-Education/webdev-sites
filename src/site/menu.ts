import type { MenuItem, MenuLink } from '@/components/SiteMenu'

/** The four services, with the labels and the order of the original site. */
export const services: MenuLink[] = [
  { label: 'Casă de expediții', href: '/servicii#expeditii' },
  { label: 'Comisionar în vamă', href: '/servicii#vama' },
  { label: 'Agent P.D.T. Intrastat', href: '/servicii#intrastat' },
  { label: 'Agent curierat rapid', href: '/servicii#curierat' },
]

/** The five items of the original menu, in its order. */
export const menu: MenuItem[] = [
  { label: 'Prima pagină', href: '/' },
  { label: 'Despre noi', href: '/despre-noi' },
  { label: 'Servicii', children: [{ label: 'Toate serviciile', href: '/servicii' }, ...services] },
  { label: 'Galerie foto', href: '/galerie-foto' },
  { label: 'Contact', href: '/contact' },
]
