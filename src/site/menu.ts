import { HOW, href, service, WHAT } from '@content/services'
import type { MenuItem } from '@/components/SiteMenu'

const list = (slugs: string[]) => slugs.map((s) => ({ label: service(s).name, href: href(s) }))

/** Groups and order of the official site; see .claude/workflows/findings/paultrans.md. "Home" is the logo. */
export const menu: MenuItem[] = [
  {
    label: 'Casa de expediții',
    children: [
      { label: 'Casa de expediții', href: '/casa-de-expeditii' },
      { label: 'Externalizarea transportului', href: '/casa-de-expeditii#externalizare' },
      { label: 'Asigurarea mărfii', href: '/casa-de-expeditii#asigurare' },
      { label: 'Despre noi', href: '/despre-noi' },
      { label: 'Galerie foto', href: '/despre-noi#galerie' },
    ],
  },
  {
    label: 'Servicii transport',
    children: [
      { label: 'Cum trimiteți marfa', children: [{ label: 'Toate serviciile', href: '/servicii-transport' }, ...list(HOW)] },
      { label: 'Ce fel de marfă', children: list(WHAT) },
    ],
  },
  { label: 'Distribuție marfă', href: '/distributie-marfa' },
  {
    label: 'Depozitare logistică',
    children: [
      { label: 'Depozitare și logistică', href: '/depozitare-logistica' },
      { label: 'Transbordare non⁠-⁠stop', href: '/depozitare-logistica#transbordare' },
    ],
  },
  {
    label: 'Service auto',
    children: [
      { label: 'Service pentru camioane', href: '/service-auto' },
      { label: 'Stație ITP', href: '/service-auto#itp' },
      { label: 'Parcare camioane', href: '/service-auto#parcare' },
    ],
  },
  { label: 'Noutăți', href: '/noutati' },
  { label: 'Contact', href: '/contact' },
]
