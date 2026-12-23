import type { MenuItem } from '@/components/SiteMenu'

/** The firm's site is one long page without a menu. These pages follow the order of its text. */
export const menu: MenuItem[] = [
  { label: 'Acasă', href: '/' },
  { label: 'Anvelope și jante', href: '/anvelope-si-jante' },
  { label: 'Geometrie roți', href: '/geometrie-roti' },
  { label: 'Prețuri', href: '/preturi' },
  { label: 'Contact', href: '/contact' },
]
