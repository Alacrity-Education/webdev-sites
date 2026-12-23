import type { MenuItem } from '@/components/SiteMenu'

/** The items of the official site, in its order. It has no groups; see .claude/workflows/findings/sosan.md. */
export const menu: MenuItem[] = [
  { label: 'Acasă', href: '/' },
  { label: 'Servicii', href: '/servicii' },
  { label: 'Despre noi', href: '/despre-noi' },
  { label: 'Contact', href: '/contact' },
]
