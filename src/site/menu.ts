import type { MenuItem } from '@/components/SiteMenu'

/** The firm's own menu: same items, same order, same group. */
export const menu: MenuItem[] = [
  { label: 'Acasă', href: '/' },
  {
    label: 'Inspecție tehnică periodică',
    children: [
      { label: 'La cât timp se face ITP', href: '/itp' },
      { label: 'Acte, valabilitate și legislație', href: '/itp#acte' },
    ],
  },
  { label: 'Tahografe', href: '/tahografe' },
  { label: 'Reglat direcții', href: '/#reglat-directii' },
  { label: 'Contact', href: '/contact' },
]
