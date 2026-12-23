import type { MenuItem } from '@/components/SiteMenu'

/** The original order; "Transport ocazional" was a section of the original home page. */
export const menu: (MenuItem & { href: string })[] = [
  { label: 'Acasă', href: '/' },
  { label: 'Transport ocazional', href: '/transport-ocazional' },
  { label: 'Program', href: '/program' },
  { label: 'Flota', href: '/flota' },
  { label: 'Contact', href: '/contact' },
  { label: 'Anunțuri', href: '/anunturi' },
]
