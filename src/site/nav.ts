import type { MenuItem, MenuLink } from './SiteMenu'

export const SITE_NAME = 'Teatrul Vasilache Botoșani'
export const OFFICIAL = 'https://teatrulvasilache.ro'
export const TICKETS =
  'https://www.entertix.ro/g/334/teatrul-pentru-copii-si-tineret-vasilache.html'
/** The theatre's 2025 activity report, a scan. */
export const REPORT_2025 = `${OFFICIAL}/anunturi/2025/Raport2025.pdf`
export const FACEBOOK = 'https://www.facebook.com/profile.php?id=61597432048878'
export const PHONE = { label: '0231 514 353', href: 'tel:+40231514353' }
export const EMAIL = 'secretariat@teatrulvasilache.ro'
export const MAP =
  'https://www.openstreetmap.org/search?query=Strada%20Victoriei%2013%2C%20Boto%C8%99ani'

/** The order and labels of the theatre's own menu. Pages that the official site
 *  links from inside Noutăți and Anunțuri sit in those groups. */
export const NAV: MenuItem[] = [
  { label: 'Buletin informativ', href: '/buletin-informativ' },
  {
    label: 'Noutăți',
    children: [
      { label: 'Noutăți și program', href: '/noutati' },
      { label: 'Scurt istoric', href: '/istoric' },
    ],
  },
  { label: 'Echipa', href: '/echipa' },
  {
    label: 'Spectacole',
    children: [
      { label: 'Tot repertoriul', href: '/spectacole' },
      { label: 'Pentru 3–4 ani', href: '/spectacole#varsta-3' },
      { label: 'Pentru 5–7 ani', href: '/spectacole#varsta-5' },
      { label: 'Pentru 8–12 ani', href: '/spectacole#varsta-8' },
      { label: 'Pentru adolescenți', href: '/spectacole#varsta-13' },
    ],
  },
  {
    label: 'Anunțuri',
    children: [
      { label: 'Concursuri și licitații', href: '/anunturi' },
      { label: 'Financiar', href: '/financiar' },
    ],
  },
  { label: 'Contact', href: '/contact' },
]
export const CTA: MenuLink = { label: 'Cumpără bilet', href: '/bilete' }
