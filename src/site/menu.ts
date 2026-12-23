import type { MenuItem } from '@/components/SiteMenu'
import { services } from '@content/services'

/** Groups, labels and order of the official menu; see .claude/workflows/findings/doralsteel.md. */
export const menu: MenuItem[] = [
  { label: 'Acasă', href: '/' },
  {
    label: 'Servicii',
    children: [
      { label: 'Toate serviciile', href: '/servicii' },
      ...services.map((s) => ({ label: s.name, href: `/servicii#${s.id}` })),
    ],
  },
  { label: 'Echipa', href: '/echipa' },
  { label: 'Flota', href: '/flota' },
  { label: 'Rute', href: '/rute' },
  { label: 'Contact', href: '/contact' },
  { label: 'Comunicate de presă', href: '/comunicate-de-presa' },
]
/** "Comanda" in the official menu and "Cerere de ofertă" in its header lead to one page. */
export const offer = { label: 'Cerere de ofertă', href: '/comanda' }
