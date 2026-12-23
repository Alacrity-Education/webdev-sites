import type { MenuItem } from '@/components/SiteMenu'

/** The seven items of the official site, in its order. It has no groups; see .claude/workflows/findings/kargoexpress.md. */
export const menu: MenuItem[] = [
  { label: 'Acasă', href: '/' },
  { label: 'Despre noi', href: '/despre-noi' },
  { label: 'Transport', href: '/transport' },
  { label: 'Rent a car', href: '/rent-a-car' },
  { label: 'Parc auto', href: '/parc-auto' },
  { label: 'Galerie foto', href: '/galerie-foto' },
  { label: 'Contact', href: '/contact' },
]
