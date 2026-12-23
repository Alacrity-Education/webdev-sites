import type { MenuItem } from '@/components/SiteMenu'

/** The three items of the original menu, in its order. It has no groups; see .claude/workflows/findings/transdadu.md. */
export const menu: MenuItem[] = [
  { label: 'Acasă', href: '/' },
  { label: 'Detalii', href: '/detalii' },
  { label: 'Contact', href: '/contact' },
]
