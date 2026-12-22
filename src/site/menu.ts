import type { MenuItem } from '@/components/SiteMenu'
import { pages } from './company'

/** The firm's own menu: same items, same order, same group. */
export const menu: MenuItem[] = [
  { label: 'Acasă', href: '/' },
  {
    label: 'Inspecție tehnică periodică',
    children: [
      { label: 'La cât timp se face ITP', href: '/itp' },
      { label: 'Legislație ITP', href: pages.law, external: true },
      { label: 'Acte necesare ITP', href: pages.papers, external: true },
      { label: 'Verifică valabilitatea ITP', href: pages.validity, external: true },
    ],
  },
  { label: 'Tahografe', href: '/tahografe' },
  { label: 'Reglat direcții', href: '/#reglat-directii' },
  { label: 'Contact', href: '/contact' },
]
