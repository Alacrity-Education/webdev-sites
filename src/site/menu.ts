import type { MenuItem } from '@/components/SiteMenu'

/** The six items of the official site, in its order. It has no groups; see .claude/workflows/findings/libertrans.md. */
export const menu: MenuItem[] = [
  { label: 'Acasă', href: '/' },
  { label: 'Despre noi', href: '/despre-noi' },
  { label: 'Program', href: '/program' },
  { label: 'Propuneri colaborare', href: '/propuneri-colaborare' },
  { label: 'Pentru angajare', href: '/pentru-angajare' },
  { label: 'Contact', href: '/contact' },
]
