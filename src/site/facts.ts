import type { MenuItem } from './components/SiteMenu'
import type { Hours } from './lib/dates'

export const OFFICIAL = 'https://cjcd.ro'
/** Where the official website keeps its documents. */
export const LIB = `${OFFICIAL}/lib/p1e0z0`
export const ARMONIA_2022 = `${LIB}/07-REVISTA-ARMONIA-2022---WebWave-compressed-meb9jkw6.pdf`

export const SITE_NAME = 'Centrul Județean de Cultură Dâmbovița'
/** The day the official website was last read for this proposal. */
export const CHECKED = '2026-12-22'

export const PHONE = { label: '0245 613 112', href: 'tel:+40245613112' }
export const EMAIL = 'office@cjcd.ro'
export const FACEBOOK = 'https://www.facebook.com/InstitutieDeCultura'
export const INSTAGRAM = 'https://www.instagram.com/culturadambovita/'
export const YOUTUBE = 'https://www.youtube.com/channel/UC3IHu3cvXOHSvnLmAQZnMzw'
export const MAP =
  'https://www.google.com/maps/search/?api=1&query=Centrul%20Jude%C8%9Bean%20de%20Cultur%C4%83%20D%C3%A2mbovi%C8%9Ba%2C%20T%C3%A2rgovi%C8%99te'
export const HOURS: Hours = {
  week: [...Array(5).fill(['08:00', '16:00']), null, null],
  special: { periods: [] },
}

export const SCHOOL = '/scoala-populara-de-arte'
export const FORMS = [
  ['Fișa de înscriere 2026–2027', `${LIB}/Fisa-inscriere_2026-2027-msn1b1jh.pdf`],
  ['Fișa de reînscriere 2026–2027', `${LIB}/fisa-reinscriere-mtill1tj.pdf`],
  ['Formularul de acord foto-video', `${LIB}/Formular-acord-foto-video-mf0qepzi.pdf`],
] as const

/** The official menu, in its order and words. "Evenimente" is new: there, events are only posters on the front page. */
export const MENU: MenuItem[] = [
  {
    label: 'Evenimente',
    children: [
      { label: 'Concerte și bilete', href: '/evenimente' },
      { label: 'Concursul „Moștenirea Văcăreștilor”', href: '/mostenirea-vacarestilor' },
      { label: 'Festivalul-concurs „Belcanto”', href: '/belcanto' },
      { label: 'Programul anual', href: '/programul-anual' },
    ],
  },
  {
    label: 'Despre noi',
    children: [
      { label: 'Istoric', href: '/istoric' },
      { label: 'Conducere', href: '/conducere' },
    ],
  },
  {
    label: 'Structura',
    children: [
      { label: 'Compartiment Cultură Tradițională', href: '/cultura-traditionala' },
      { label: 'Orchestra Populară „Chindia”', href: '/orchestra-populara-chindia' },
      { label: 'Școala Populară de Arte „Octav Enigărescu”', href: SCHOOL },
      { label: 'Orchestra Simfonică „Muntenia”', href: '/orchestra-simfonica-muntenia' },
      { label: 'Secțiunea Comunicare / Strategii', href: '/comunicare-strategii' },
    ],
  },
  {
    label: 'Informații publice',
    children: [
      { label: 'Informații de interes public', href: '/informatii-publice' },
      { label: 'Avertizori în interes public', href: '/avertizori-in-interes-public' },
      { label: 'Buletinul informativ', href: '/informatii-publice#buletinul-informativ' },
      { label: 'Concursuri de angajare', href: '/informatii-publice#concursuri' },
      { label: 'Finanțări nerambursabile', href: '/finantari-nerambursabile' },
      { label: 'Buget din toate sursele de venituri', href: '/informatii-publice#buget' },
      { label: 'Bilanțuri contabile', href: '/informatii-publice#bilanturi' },
      { label: 'Achiziții publice', href: '/informatii-publice#achizitii' },
      { label: 'Declarații de avere și interese', href: `${OFFICIAL}/declaratii-de-avere-si-interese`, external: true },
      { label: 'Formulare tip', href: '/informatii-publice#formulare-tip' },
    ],
  },
  { label: 'Revista Armonia', href: '/revista-armonia' },
  { label: 'Contact', href: '/contact' },
]
