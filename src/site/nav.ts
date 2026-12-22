import type { MenuItem, MenuLink } from './SiteMenu'

export const SITE_NAME = 'Teatrul Tudor Vianu Giurgiu'
export const OFFICIAL = 'https://www.teatrultudorvianu.ro'
/** The day the official website was read. */
export const READ = '22 decembrie 2026'
export const READ_YMD = '2026-12-22'
export const RESERVATIONS = { label: '0760 262 906', href: 'tel:+40760262906' }
export const PHONE = { label: '0246 213 005', href: 'tel:+40246213005' }
export const ESCAPE = { label: '0753 116 156', href: 'tel:+40753116156' }
export const EMAIL = 'teatrultudorvianu@gmail.com'
export const ADDRESS = 'Strada Mircea cel Bătrân nr.\u00a01, Giurgiu'
export const TICKETS = 'https://www.bilete.ro/'
export const FACEBOOK = 'https://www.facebook.com/tudorvianu.teatru'
export const INSTAGRAM = 'https://www.instagram.com/teatrul_tudorvianu/'
export const YOUTUBE = 'https://www.youtube.com/channel/UCadzZOjJ0tIYa1Hznf5k6AA'
/** The theatre's building, with this address, in OpenStreetMap. */
export const MAP = 'https://www.openstreetmap.org/way/89250448'
/** Files on the official website. */
export const doc = (id: string) =>
  `${OFFICIAL}/_files/ugd/${id.includes('_') ? id : `5bdd2d_${id}`}.pdf`

/** Order and labels of the theatre's own menu; its "Acasă" is the logo. */
export const NAV: MenuItem[] = [
  {
    label: 'Spectacole',
    children: [
      { label: 'Toate spectacolele', href: '/spectacole' },
      { label: 'Evenimente viitoare', href: '/program' },
      { label: 'Program decembrie 2026', href: '/program#decembrie-2026' },
      { label: 'Bilete', href: '/bilete' },
      { label: 'Regulament pentru spectatori', href: '/regulament' },
    ],
  },
  {
    label: 'Despre noi',
    children: [
      { label: 'Artiști colaboratori ai teatrului', href: '/echipa' },
      { label: 'Echipa administrativă și tehnică', href: '/echipa#administrativ' },
      { label: 'Istoric', href: '/istoric' },
      { label: 'Parteneri', href: '/parteneri' },
      { label: 'Contact', href: '/contact' },
      {
        label: 'Informații publice',
        children: [
          { label: 'Transparență', href: '/transparenta' },
          { label: 'Posturi vacante', href: '/posturi-vacante' },
        ],
      },
    ],
  },
  {
    label: 'Play Giurgiu',
    children: [
      { label: 'Play Giurgiu 2026', href: '/play-giurgiu#editia-2026' },
      { label: 'Play Giurgiu 2025', href: '/play-giurgiu#editia-2025' },
      { label: 'Play Giurgiu 2024', href: '/play-giurgiu#editia-2024' },
    ],
  },
  {
    label: 'Halloween',
    children: [
      { label: 'Casa Groazei 2026', href: '/halloween#editia-2026' },
      { label: 'Casa Groazei 2024', href: '/halloween#editia-2024' },
      { label: 'Casa Groazei 2023', href: '/halloween#editia-2023' },
      { label: 'Casa Groazei 2022', href: '/halloween#editia-2022' },
    ],
  },
  {
    label: 'Moș Crăciun',
    children: [
      { label: 'Casa lui Moș Crăciun 2026', href: '/mos-craciun#editia-2026' },
      { label: 'Casa lui Moș Crăciun 2025', href: '/mos-craciun#editia-2025' },
      { label: 'Casa lui Moș Crăciun 2024', href: '/mos-craciun#editia-2024' },
      { label: 'Casa lui Moș Crăciun 2023', href: '/mos-craciun#editia-2023' },
      { label: 'Un Moș Crăciun adevărat, 2022', href: '/mos-craciun#editia-2022' },
    ],
  },
  { label: 'Escape Room', href: '/escape-room' },
  {
    label: 'Anunțuri',
    children: [
      { label: 'Toate anunțurile', href: '/anunturi' },
      { label: 'Concursul „Curat murdar, coane Fănică!”', href: '/anunturi#curat-murdar' },
      { label: 'Arhivă', href: '/anunturi#arhiva' },
    ],
  },
]
export const CTA: MenuLink = { label: 'Bilete', href: '/bilete' }
