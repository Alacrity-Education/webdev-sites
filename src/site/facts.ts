import type { MenuItem } from './components/SiteMenu'

export const OFFICIAL = 'https://centrulculturalvalcea.ro'
export const FID = 'https://filarmonica-valcea.ro'
export const ARIEL = 'https://www.arieltheatre.ro/'
export const CINEMA = 'https://www.cinemageosaizescu.ro'

export const SITE_NAME = 'Centrul Cultural Municipal Râmnicu Vâlcea'
/** The day the official websites were last read for this proposal. */
export const CHECKED = '2026-12-22'

export const PHONE = { label: '0350\u00a0803\u00a0036', href: 'tel:+40350803036' }
export const PHONE_FID = { label: '0350\u00a0800\u00a0949', href: 'tel:+40350800949' }
export const PHONE_CINEMA = { label: '0350\u00a0427\u00a0500', href: 'tel:+40350427500' }
export const EMAIL = 'filarmonicavl@yahoo.com'
export const CUI = '7538326'
export const FACEBOOK = 'https://www.facebook.com/filarmonica.valcea/'
export const FACEBOOK_CINEMA = 'https://www.facebook.com/cinemageosaizescuvl'
export const YOUTUBE = 'https://www.youtube.com/channel/UCdEpQF95YNzkEDzjLjKm88g'

/** The theatre plays at Cinema Geo Saizescu, so both share that hall's page on bilete.ro. */
export const TICKETS = {
  filarmonica: 'https://www.bilete.ro/organizatori/V2M7OR2RC3/filarmonica-ramnicu-valcea',
  ariel: 'https://www.bilete.ro/locatii/MK735GW7ZC/cinema-geo-saizescu-ramnicu-valcea',
  cinema: 'https://www.bilete.ro/locatii/MK735GW7ZC/cinema-geo-saizescu-ramnicu-valcea',
  abonamente: 'https://www.bilete.ro/abonamente-filarmonica-ramnicu-valcea/',
}
export const AGENDA = `${FID}/wp-content/uploads/2026/11/AGENDA-CULTURALA-VALCEANA-DECEMBRIE-2026.pdf`
export const EXAMS = `${FID}/concursuri-si-examene/`
export const DECLARATIONS = `${OFFICIAL}/declaratii-de-avere-si-interese/`

export type Place = {
  id: string
  name: string
  what: string
  address: string
  seats?: number
  phone?: { label: string; href: string }
  map: string
}
/** Addresses and seats: Regulamentul de organizare și funcționare (1.09.2026), art. 3. Map links: the official home page. */
export const PLACES: Place[] = [
  {
    id: 'sala-lahovari',
    name: 'Sala Lahovari',
    what: 'Sala de concerte a Filarmonicii, în clădirea Colegiului „Alexandru Lahovari”',
    address: 'Calea lui Traian nr. 138 B',
    seats: 306,
    phone: PHONE_FID,
    map: 'https://maps.app.goo.gl/ao3hUPdxcSJSfDBs6',
  },
  {
    id: 'cinema-geo-saizescu',
    name: 'Cinema Geo Saizescu',
    what: 'Filme și spectacole ale Teatrului Ariel',
    address: 'Bd. Tineretului nr. 2A',
    seats: 174,
    phone: PHONE_CINEMA,
    map: 'https://maps.app.goo.gl/PGHAwFbVq3phEC4x7',
  },
  {
    id: 'sala-studio',
    name: 'Sala Studio a Teatrului Ariel',
    what: 'În Parcul Zăvoi',
    address: 'Str. Știrbei Vodă nr. 11',
    seats: 48,
    phone: PHONE_CINEMA,
    map: 'https://maps.app.goo.gl/Gc3SjkguUHVhnrEM6',
  },
  {
    id: 'sediul-administrativ',
    name: 'Sediul administrativ',
    what: 'Conducere, secretariat și compartimente',
    address: 'Bd. Tudor Vladimirescu nr. 15',
    phone: PHONE,
    map: 'https://maps.app.goo.gl/o6NNuGpPhCAxcwbH8',
  },
]

/** Romanian puts „de” after numbers that end in 20–99 or 00. */
export const seats = (n: number) => `${n}${n % 100 >= 20 || n % 100 === 0 ? ' de' : ''} locuri`

/** Opening hours, Monday first. A day can have several intervals. */
export type Week = [string, string][][]
export type Office = {
  id: string
  name: string
  sells: string
  address: string
  phone: Place['phone']
  week: Week
}
export const OFFICES: Office[] = [
  {
    id: 'agentia-filarmonicii',
    name: 'Agenția de bilete a Filarmonicii',
    sells: 'Concerte și abonamente',
    address: 'Calea lui Traian nr. 138 B',
    phone: PHONE_FID,
    week: [
      [
        ['09:00', '13:00'],
        ['14:00', '20:00'],
      ],
      [['12:00', '17:00']],
      [['09:00', '17:00']],
      [['09:00', '17:00']],
      [['09:00', '15:00']],
      [],
      [],
    ],
  },
  {
    id: 'casieria-cinematografului',
    name: 'Casieria Cinema Geo Saizescu',
    sells: 'Filme și spectacole de teatru',
    address: 'Bd. Tineretului nr. 2A',
    phone: PHONE_CINEMA,
    week: [
      [['12:00', '19:00']],
      [['12:00', '19:00']],
      [['12:00', '19:00']],
      [['12:00', '19:00']],
      [['12:00', '19:00']],
      [['11:00', '19:00']],
      [['11:00', '19:00']],
    ],
  },
]

/** The official menu, in its own order and words. New: „Program”, the group „Centrul Cultural” (its name
 *  in the official footer) for the three parts shown on the official home page, and „Unde ne găsești”. */
export const MENU: MenuItem[] = [
  { label: 'Acasă', href: '/' },
  { label: 'Program', href: '/program' },
  {
    label: 'Centrul Cultural',
    children: [
      { label: 'Despre Centrul Cultural', href: '/centrul-cultural' },
      { label: 'Filarmonica „Ion Dumitrescu”', href: '/filarmonica' },
      { label: 'Teatrul Ariel', href: '/teatrul-ariel' },
      { label: 'Cinema Geo Saizescu', href: '/cinema' },
    ],
  },
  {
    label: 'Informații publice',
    children: [
      { label: 'Toate documentele', href: '/informatii-publice' },
      { label: 'Organizarea CCM', href: '/informatii-publice#organizare' },
      { label: 'Bugetul CCM', href: '/informatii-publice#buget' },
      { label: 'Etică și integritate', href: '/informatii-publice#etica' },
      { label: 'Declarații de avere și interese', href: DECLARATIONS, external: true },
      { label: 'Achiziții publice', href: '/informatii-publice#achizitii' },
      { label: 'Concursuri și examene', href: EXAMS, external: true },
    ],
  },
  { label: 'Echipa CCM', href: '/echipa-ccm' },
  { label: 'Unde ne găsești', href: '/unde-ne-gasesti' },
]
export const CTA = { label: 'Bilete', href: '/bilete' }
