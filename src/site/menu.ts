import type { MenuItem } from '@/components/SiteMenu'

/** The order and labels of the menu on https://www.mirfo.ro/, which has no groups. */
export const menu: (MenuItem & { href: string })[] = [
  { label: 'Prima pagină', href: '/' },
  { label: 'Utilaje și echipamente', href: '/utilaje-si-echipamente' },
  { label: 'Piese de schimb și de uzură', href: '/piese-de-schimb-si-de-uzura' },
  { label: 'Service', href: '/service' },
  { label: 'Contact', href: '/contact' },
]
