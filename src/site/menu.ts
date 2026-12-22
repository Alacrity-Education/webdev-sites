import type { MenuItem } from '@/components/SiteMenu'
import { routes } from '@content/routes'

/** Groups, order and labels of the official site; see .claude/workflows/findings/obada.md. */
export const menu: MenuItem[] = [
  { label: 'Acasă', href: '/' },
  {
    label: 'Transport',
    children: [
      { label: 'Trasee', href: '/trasee' },
      ...routes.map((r) => ({ label: r.name, href: `/trasee/${r.slug}` })),
      { label: 'De unde plecați', href: '/trasee#plecari' },
      { label: 'Rezervări și reduceri', href: '/rezervari' },
      { label: 'Termeni și condiții', href: '/termeni' },
    ],
  },
  { label: 'Service+ITP', href: '/service-itp' },
  { label: 'Restaurant', href: '/restaurant' },
  { label: 'Contact', href: '/contact' },
]
/** On the official site these are in the footer only; its other footer links are in the Transport group. */
export const footerMenu = [
  { label: 'Despre noi', href: '/despre-noi' },
  { label: 'Noutăți', href: '/noutati' },
]
