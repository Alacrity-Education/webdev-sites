import type { MenuItem } from '@/components/SiteMenu'
import { routes } from '@content/routes'

/** Groups, order and labels of the official site; see .claude/workflows/findings/romdantrans.md. */
export const menu: MenuItem[] = [
  { label: 'Despre noi', href: '/despre-noi' },
  { label: 'Rezervări', href: '/rezervari' },
  { label: 'Flota', href: '/flota' },
  {
    label: 'Curse',
    children: [
      { label: 'Informații curse', href: '/curse' },
      { label: 'Dispecerat Bârlad', href: '/contact#dispecerat' },
      ...routes.map((r) => ({ label: r.name, href: `/curse/${r.slug}` })),
    ],
  },
  {
    label: 'Închirieri autocare',
    children: [
      { label: 'Excursii ocazionale', href: '/inchirieri-autocare' },
      { label: 'Mașini și dotări', href: '/inchirieri-autocare#masini' },
      { label: 'Grupuri organizate', href: '/inchirieri-autocare#grupuri' },
    ],
  },
  { label: 'Transport intern/internațional', href: '/transport' },
  { label: 'Contact', href: '/contact' },
]
