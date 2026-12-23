import type { MenuItem } from '@/components/SiteMenu'

/** The three items of the official site, in its order. It has no groups; see .claude/workflows/findings/ferest.md. */
export const menu: MenuItem[] = [
  { label: 'Prezentare', href: '/prezentare' },
  { label: 'Transport național și internațional', href: '/transport-national-si-international' },
  { label: 'Contact', href: '/contact' },
]
