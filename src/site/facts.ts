import type { MenuItem } from './components/SiteMenu'

export const OFFICIAL = 'https://www.culturabraila.ro'
const UP = `${OFFICIAL}/wp-content/uploads`

export const SITE_NAME = 'Centrul Cultural și de Agrement „Chira Chiralina” Brăila'
/** The day the official website was last read for this proposal. */
export const CHECKED = '2026-12-22'

export const PHONE = { label: '0239\u00a0614\u00a0118', href: 'tel:+40239614118' }
export const EMAIL = 'contact@culturabraila.ro'
export const HOURS = 'luni–vineri, 08:00–16:00'
export const BOOKING_HOURS = 'luni–joi, 08:30–16:30, și vineri, 08:30–12:00'
export const FACEBOOK = 'https://www.facebook.com/chirachiralinabraila'
export const DIRECTIONS = 'https://www.google.com/maps/search/?api=1&query=45.27282%2C27.97316'

/** The official website's nine menu items, in its order and words; two pairs are grouped. */
export const MENU: MenuItem[] = [
  { label: 'Despre noi', href: '/despre-noi' },
  {
    label: 'Agenda culturală',
    children: [
      { label: 'Evenimente', href: '/agenda-culturala' },
      { label: 'Festivaluri și concursuri', href: '/agenda-culturala#festivaluri' },
      { label: 'Arhiva pe ani', href: '/agenda-culturala#arhiva' },
    ],
  },
  {
    label: 'Oferta educațională',
    children: [
      { label: 'Cursuri', href: '/oferta-educationala' },
      { label: 'Clubul de lectură „Coperți”', href: '/clubul-de-lectura' },
    ],
  },
  { label: 'Plimbări pe Dunăre', href: '/plimbari-pe-dunare' },
  {
    label: 'Informații publice',
    children: [
      { label: 'Documente', href: '/informatii-publice' },
      { label: 'Anunțuri', href: '/anunturi' },
    ],
  },
  { label: 'Contact', href: '/contact' },
]

export type Doc = readonly [label: string, href: string, note?: string]

export const DOCS: { id: string; title: string; items: Doc[] }[] = [
  {
    id: 'organizare',
    title: 'Organizare',
    items: [
      [
        'Reorganizarea Casei de Cultură și transformarea în Centrul Cultural și de Agrement Chira Chiralina',
        `${UP}/2025/07/HCLM-570-din-27.09.2024-privind-reorganizarea-Casei-de-Cultura-si-transformarea-in-Centrul-Cultural-si-de-Agrement-Chira-Chiralina.pdf`,
        'HCLM 570 din 27 septembrie 2024',
      ],
      ['Regulament de organizare și funcționare', `${UP}/2025/07/REGULAMENT-DE-ORGANIZARE-SI-FUNCTIONARE.pdf`, 'aplicat de la 1 ianuarie 2025'],
      ['Regulament intern 2026', `${UP}/2026/09/ROI_Editia_I_Revizia_nr_1.pdf`, 'ediția I, revizia 1'],
    ],
  },
  {
    id: 'tarife',
    title: 'Tarife',
    items: [
      ['Ajustare tarife, aplicabile de la 1 august 2025', `${UP}/2026/01/HCLM-467-ajustare-tarife.pdf`, 'HCLM 467 din 31 iulie 2025'],
      [
        'Normele de fundamentare a tarifelor practicate de Centrul Cultural',
        `${UP}/2026/01/HCLM-726-privind-Normele-de-fundamentare-a-traifelor-practficate-de-Centrul-Cultural-si-de-Agrement-Chira-Chiralina.pdf`,
        'HCLM 726, fișier mare: 34 MB',
      ],
      ['Metodologia tarifelor de utilizare a infrastructurii portuare', `${UP}/2026/07/fisier498321.pdf`, 'fișier mare: 37 MB'],
    ],
  },
  {
    id: 'buget',
    title: 'Buget',
    items: [
      ['Buget 2026 rectificat', `${UP}/2026/07/Buget-rectificat-2026.pdf`],
      ['Buget 2026 și estimări 2027–2029', `${UP}/2026/05/buget-2026.pdf`],
      ['Buget 2025 și estimări 2026–2028', `${UP}/2026/02/Buget.pdf`],
    ],
  },
  {
    id: 'salarii',
    title: 'Salarii de bază',
    items: [
      ['La 30 septembrie 2026', `${UP}/2026/09/Salarii.pdf`],
      ['La 31 martie 2026', `${UP}/2026/04/Salariile-de-baza-pentru-personalul-contractul-din-CCACC-Braila-la-dat-de-31-martie-2026-.pdf`],
      ['Publicate în ianuarie 2026', `${UP}/2026/01/SALARII-de-baza-pentru-personalul-din-cadrul-CCA-Chira-Chiralina-Braila.pdf`],
    ],
  },
]

/** From the official announcements page, newest first. The month is the one in the file's address. */
export const NOTICES: { id: string; title: string; items: Doc[] }[] = [
  {
    id: 'oferte',
    title: 'Cereri de ofertă',
    items: [
      ['Scenotehnică, 31 decembrie 2026', `${UP}/2026/12/Oferte-scenotehnica-Revelion.pdf`, 'decembrie 2026'],
      ['Sonorizare și lumini, It’s Christmas Time', `${UP}/2026/12/Cerere-oferta-sonorizare-si-lumini-Its-Christmas-Time.pdf`, 'decembrie 2026'],
      ['Servicii de cazare și masă', `${UP}/2026/11/Cerere-oferta-servicii-cazare-si-masa.pdf`, 'noiembrie 2026'],
      ['Servicii hoteliere, Golden Horn Brass', `${UP}/2026/10/Servicii-hoteliere-Golden-Horn-Brass-.pdf`, 'octombrie 2026'],
      ['Prezentator, Gala Ana Aslan', `${UP}/2026/09/Servicii-prezentare-Gala-Ana-Aslan.pdf`, 'septembrie 2026'],
      ['Program artistic, premierea cuplurilor cu 50 de ani de căsnicie', `${UP}/2026/09/Cerere-oferta-artistica.pdf`, 'septembrie 2026'],
      ['Scenotehnică, Festivalul Florilor', `${UP}/2026/09/cerere-oferte-scenotehnica-festivalul-florilor.pdf`, 'septembrie 2026'],
      ['Program artistic, Festivalul Florilor', `${UP}/2026/09/Cerere-oferte-artistice-festivalul-florilor.pdf`, 'septembrie 2026'],
      ['Servicii de scenotehnică', `${UP}/2026/09/Cerere-oferta-servicii-scenotehnica.pdf`, 'septembrie 2026'],
    ],
  },
  {
    id: 'consultari',
    title: 'Consultări publice',
    items: [
      ['Normele de fundamentare a tarifelor, de la 1 ianuarie 2027', `${UP}/2026/09/Consultare-norme-fundamentare.pdf`, 'septembrie 2026'],
      [
        'Metodologia tarifelor de utilizare a infrastructurii portuare',
        `${UP}/2025/12/Anunt-consultari-privind-metodologia-de-stabilire-a-tarifelor-de-utilizare-a-infrastructurii-portuare.pdf`,
        'decembrie 2025',
      ],
    ],
  },
  {
    id: 'angajari',
    title: 'Angajări',
    items: [
      ['Anularea concursului pentru supraveghetor sală', `${UP}/2026/10/Anunt-anulare-concurs.pdf`, 'octombrie 2026'],
      ['Suspendarea concursului pentru supraveghetor sală', `${UP}/2026/10/anunut-suspendare-concurs.pdf`, 'octombrie 2026'],
      ['Concurs administrator', `${UP}/2026/07/ANUNT-ADMINISTRATOR.pdf`, 'iulie 2026, încheiat'],
      ['Concurs consultant artistic', `${UP}/2026/06/Anunt-angajare-consilier-artistic.pdf`, 'iunie 2026, încheiat'],
      ['Concurs inspector de specialitate achiziții publice', `${UP}/2026/06/anunt-1.pdf`, 'iunie 2026, încheiat'],
      ['Concurs marinar', `${UP}/2026/05/anunt-marinar.pdf`, 'mai 2026, încheiat'],
    ],
  },
]

export const FESTIVALS = [
  {
    name: 'Armonifest',
    kind: 'Festival coral național. În 2026 au fost anunțate coruri din București, Ploiești, Brașov și Brăila.',
    last: 'Ediția a VIII-\u2060a',
    date: '21 martie 2026',
    href: '/agenda-culturala/festivalul-armonifest-2026',
  },
  {
    name: 'Întâlnirea umoriștilor',
    kind: 'Festival-\u2060concurs de rime, proză și aforisme umoristice, cu Academia de Umor „Chira Chiralina”.',
    last: 'Ediția a VIII-\u2060a',
    date: '25 aprilie 2026',
    href: '/agenda-culturala/intalnirea-umoristilor-2026',
  },
  {
    name: 'Seară de Mai',
    kind: 'Festival-\u2060concurs de muzică folk pentru tineri, în aer liber, cu Clubul de Turism „Proilavia”.',
    last: 'Ediția a XV-\u2060a',
    date: '23 mai 2026',
    href: '/agenda-culturala/seara-de-mai-2026',
  },
  {
    name: 'Întâlnirea epigramiștilor',
    kind: 'Festival-\u2060concurs național. La ultima ediție publicată, 84 de epigramiști au trimis 336 de epigrame.',
    last: 'Ediția a XXXVIII-\u2060a',
    date: '4 octombrie 2025',
    href: '/agenda-culturala/intalnirea-epigramistilor-2025',
  },
  {
    name: 'Memorialul „Maria Albuleț”',
    kind: 'Turneu internațional de șah feminin, cu sprijinul Federației Române de Șah.',
    last: null,
    date: null,
    href: null,
  },
] as const

/** Year pages of the official agenda. */
export const ARCHIVE: (readonly [string, string])[] = [
  ...['2026', '2025'].map((y) => [y, `${OFFICIAL}/event-category/${y}/`] as const),
  ...Array.from({ length: 11 }, (_, i) => String(2024 - i)).map(
    (y) => [y, `${OFFICIAL}/event-category/agenda-culturala-${y}/`] as const,
  ),
]
