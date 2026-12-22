import type { MenuItem, MenuLink } from './SiteMenu'

export const SITE_NAME = 'Teatrul de Păpuși „Prichindel” Alba Iulia'
export const SITE_NAME_EN = '“Prichindel” Puppet Theatre Alba Iulia'
export const OFFICIAL = 'https://www.teatrulalba.ro/'
export const FITAB = 'https://fitab.ro/'
export const TICKETS = 'https://www.eventim.ro/artist/teatrul-de-ppusi-prichindel-alba-iulia/'
export const REPORT_2025 = `${OFFICIAL}wp-content/uploads/2026/04/RAPORT-DE-ACTIVITATE-2025.pdf`
export const FACEBOOK = 'https://www.facebook.com/teatruldepapusi.prichindel'
export const YOUTUBE = 'https://www.youtube.com/c/TeatrulPrichindel'
export const PHONES = [
  { label: '0372 758 351', href: 'tel:+40372758351' },
  { label: '0258 811 752', href: 'tel:+40258811752' },
]
export const EMAIL = 'secretariat@teatrulalba.ro'
export const EMAIL_MARKETING = 'marketing@teatrulalba.ro'
export const MAP =
  'https://www.google.com/maps/search/?api=1&query=Teatrul%20de%20P%C4%83pu%C8%99i%20Prichindel%20Alba%20Iulia'

const official = (label: string, path: string): MenuLink => ({ label, href: OFFICIAL + path, external: true })

export const ABOUT: MenuLink[] = [
  { label: 'Prezentare', href: '/prezentare' },
  { label: 'Actori', href: '/actori' },
  { label: 'Echipa', href: '/echipa' },
  { label: 'Ateliere de teatru', href: '/ateliere' },
]
export const PUBLIC_INFO: MenuLink[] = [
  official('Declarații de avere și interese', 'echipa/'),
  official('Transparența veniturilor', 'transparenta-veniturilor/'),
  official('Regulament de organizare și funcționare', 'regulament-de-organizare-si-functionare/'),
  official('Regulament de ordine interioară', 'regulament-de-ordine-interioara/'),
  { label: 'Cereri, informații, reclamații', href: '/contact#cereri' },
  official('Informări și legislație', 'informari-legislatie/'),
  official('Organigrama', 'organigrama/'),
  official('Cod etic', 'cod-etic/'),
]

/** The groups, order and labels of the theatre's own menu. */
export const NAV: MenuItem[] = [
  {
    label: 'Despre noi',
    children: [
      { label: 'Teatrul', children: ABOUT },
      { label: 'Informații publice', children: PUBLIC_INFO },
    ],
  },
  {
    label: 'Spectacole',
    children: [
      { label: 'Repertoriu curent', href: '/spectacole' },
      { label: 'Arhivă', href: '/spectacole/arhiva' },
      { label: 'Spectacole pentru grupuri', href: '/grupuri' },
    ],
  },
  {
    label: 'Program',
    children: [
      { label: 'Program de spectacole', href: '/program' },
      { label: 'Festivalul „Povești”', href: '/festival' },
    ],
  },
  {
    label: 'Bilete online',
    children: [
      { label: 'Cumpără pe Eventim', href: TICKETS, external: true },
      { label: 'Prețuri și informații utile', href: '/bilete' },
      { label: 'Reguli la spectacol', href: '/bilete#reguli' },
    ],
  },
  { label: 'Anunțuri', href: '/anunturi' },
  { label: 'Media', href: '/media' },
  { label: 'Contact', href: '/contact' },
]

export const NAV_EN: MenuItem[] = [
  { label: 'Home', href: '/en' },
  { label: 'About us', href: '/en/about-us' },
  { label: 'Team', href: '/en/team' },
  { label: 'Performances', href: '/en/performances' },
  { label: 'Buy tickets online', href: TICKETS, external: true },
  { label: 'Media', href: '/media' },
  { label: 'Contact', href: '/en/contact' },
]
