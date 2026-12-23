import type { MenuItem } from '@/components/SiteMenu'
import { routes } from '@content/routes'

/** Order and labels of the official site; see .claude/workflows/findings/exclusivlv.md. */
export const menu: MenuItem[] = [
  { label: 'Acasă', href: '/' },
  { label: 'Prezentare', href: '/prezentare' },
  { label: 'Servicii', href: '/servicii' },
  {
    label: 'Program Transport',
    children: [
      { label: 'Toate rutele', href: '/program-transport' },
      ...routes.map((r) => ({ label: r.name, href: `/program-transport/${r.slug}` })),
    ],
  },
  { label: 'Contact', href: '/contact' },
]
