import { CLIENT_LOGIN } from '@content/company'
import type { MenuItem, MenuLink } from '@/components/SiteMenu'

/** The groups of the official menu, in its order. "Precomandă" is the button at the end of the bar. */
export const menu: MenuItem[] = [
  { label: 'Companie', children: [
    { label: 'Istoric', href: '/companie#istoric' },
    { label: 'Compania', href: '/companie' },
    { label: 'Parteneri', href: '/companie#parteneri' },
    { label: 'Mediu și calitate', href: '/companie#mediu-calitate' },
  ] },
  { label: 'Subdivizii', children: [
    { label: 'Transport', href: '/transport' },
    { label: 'Service', children: [
      { label: 'Vopsitorie', href: '/service#vopsitorie' },
      { label: 'Mecanică', href: '/service#mecanica' },
      { label: 'ITP', href: '/service#itp' },
    ] },
    { label: 'Distribuție combustibil', href: '/distributie-combustibil' },
    { label: 'Construcții', children: [
      { label: 'Civile', href: '/constructii#civile' },
      { label: 'Industriale', href: '/constructii#industriale' },
      { label: 'Drumuri și poduri', href: '/constructii#drumuri-poduri' },
      { label: 'Materiale', href: '/constructii#materiale' },
      { label: 'Utilaje', href: '/constructii#utilaje' },
    ] },
  ] },
  { label: 'Acces clienți', href: CLIENT_LOGIN, external: true },
  { label: 'Cariere', children: [
    { label: 'Echipa Labirint', href: '/cariere' },
    { label: 'Dezvoltare profesională', href: '/cariere#dezvoltare' },
    { label: 'Locuri disponibile', href: '/cariere#locuri' },
  ] },
  { label: 'Contact', href: '/contact' },
]
export const cta: MenuLink = { label: 'Precomandă', href: '/precomanda' }
