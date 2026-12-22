import type { MenuItem } from '@/components/SiteMenu'

/** The seven items of the official menu, in its order; it has no groups. */
export const menu: MenuItem[] = [
  { label: 'Pagina principală', href: '/' },
  { label: 'Transport local', href: '/transport-local' },
  { label: 'ITP', href: '/itp' },
  { label: 'Taxi', href: '/taxi' },
  { label: 'Autocare', href: '/autocare' },
  { label: 'Transport mărfuri', href: '/transport-marfuri' },
  { label: 'Galerie foto', href: '/galerie-foto' },
]
