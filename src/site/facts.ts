import type { MenuItem } from './components/SiteMenu'

export const OFFICIAL = 'https://www.centrulculturaldeva.ro'
const UP = `${OFFICIAL}/wp-content/uploads`

export const SITE_NAME = 'Centrul Cultural „Drăgan Muntean” Deva'
/** The day the official website was last read for this proposal. */
export const CHECKED = '2026-12-22'

export const PHONE = { label: '0354\u00a0408\u00a0907', href: 'tel:+40354408907' }
export const FAX = '0354\u00a0408\u00a0908'
export const EMAIL = 'centrulculturaldeva@gmail.com'
export const FACEBOOK = 'https://www.facebook.com/CentrulCulturalDeva/'
export const DIRECTIONS =
  'https://www.google.com/maps/search/?api=1&query=Centrul+Cultural+Dr%C4%83gan+Muntean+Pia%C8%9Ba+Victoriei+7+Deva'

export const DOCS = {
  rof: `${UP}/2024/04/ROF-2023.pdf`,
  ri: `${UP}/2019/03/REGULAMENT_INTERN_2019.pdf`,
  organigrama: `${UP}/2024/04/Organigrama.pdf`,
  functii: `${UP}/2026/10/Situatie-salarii-SEPTEMBRIE-2026.pdf`,
  salarii: `${UP}/2026/03/Situatie-salarii2026.pdf`,
  conduita: `${UP}/2019/03/CODUL_DE_CONDUITA.pdf`,
  gdpr: `${OFFICIAL}/prelucrarea-datelor-personale/`,
  declaratii: `${OFFICIAL}/despre-noi/declaratii-de-avere-si-de-interese/`,
  sna: `${UP}/2022/03/Declaratie_SNA.pdf`,
  cererePj: `${UP}/2019/03/INCHIRIERE_SALA_DE_SPECTACOLE_PJ.docx`,
  cererePf: `${UP}/2019/03/INCHIRIERE_SPATIU_PF.docx`,
  planMare: `${UP}/2019/04/schema_sala_mare.jpg`,
  planMica: `${UP}/2019/04/schema_sala_mica.jpg`,
}
export const BUDGETS = [
  ['Buget 2025', `${UP}/2026/02/BUGET-AN-2025.pdf`],
  ['Buget 2024', `${UP}/2026/02/BUGET-AN-2024.pdf`],
] as const
export const BALANCES = [
  ['31 decembrie 2025', `${UP}/2026/02/BILANT-AN-2025.pdf`],
  ['31 decembrie 2024', `${UP}/2026/02/BILANT-AN-2024.pdf`],
  ['31 decembrie 2023', `${UP}/2024/05/2023.pdf`],
  ['31 decembrie 2022', `${UP}/2024/05/2022.pdf`],
  ['31 decembrie 2021', `${UP}/2024/05/2021.pdf`],
  ['31 decembrie 2020', `${UP}/2021/05/Bilant.pdf`],
  ['30 iunie 2019', `${UP}/2019/08/30_iun_2019.pdf`],
  ['31 martie 2019', `${UP}/2019/08/31_mart_2019.pdf`],
  ['31 decembrie 2018', `${UP}/2019/08/31_dec_2018.pdf`],
] as const

/** The official website's menu and sidebar, in its own order and words. "Festivaluri" is the only new label. */
export const MENU: MenuItem[] = [
  { label: 'Acasă', href: '/' },
  {
    label: 'Despre Noi',
    children: [
      {
        label: 'Centrul Cultural',
        children: [
          { label: 'Despre Noi', href: '/despre-noi' },
          { label: 'Formații și cursuri', href: '/formatii-si-cursuri' },
          { label: 'Conducere', href: '/conducere' },
          { label: 'Secții / Compartimente', href: '/conducere#compartimente' },
          { label: 'Legislație', href: '/informatii-publice#legislatie' },
        ],
      },
      {
        label: 'Organizare',
        children: [
          { label: 'Regulamentul de Organizare și Funcționare', href: DOCS.rof, external: true },
          { label: 'Regulamentul Intern', href: DOCS.ri, external: true },
          { label: 'Organigrama', href: DOCS.organigrama, external: true },
          { label: 'Statul de Funcții', href: DOCS.functii, external: true },
          { label: 'Codul de Conduită', href: DOCS.conduita, external: true },
          { label: 'Prelucrarea datelor personale', href: DOCS.gdpr, external: true },
        ],
      },
    ],
  },
  {
    label: 'Festivaluri',
    children: [
      { label: 'Toate festivalurile', href: '/festivaluri' },
      { label: 'Face of Dance 2026', href: '/festivaluri/face-of-dance' },
      { label: 'Stelele Cetății 2026', href: '/festivaluri/stelele-cetatii' },
      { label: 'Deva Music Star 2026', href: '/festivaluri/deva-music-star' },
      { label: 'Liviu Oros 2026', href: '/festivaluri/liviu-oros' },
    ],
  },
  {
    label: 'Evenimente',
    children: [
      { label: 'Evenimente', href: '/evenimente' },
      { label: 'Agenda Culturală', href: '/evenimente#agenda' },
    ],
  },
  { label: 'Tarife', href: '/tarife' },
  {
    label: 'Informații publice',
    children: [
      { label: 'Toate documentele', href: '/informatii-publice' },
      { label: 'Buget din toate sursele de venituri', href: '/informatii-publice#buget' },
      { label: 'Bilanțuri contabile', href: '/informatii-publice#bilanturi' },
      { label: 'Declarații de avere și de interese', href: DOCS.declaratii, external: true },
      { label: 'SNA', href: DOCS.sna, external: true },
    ],
  },
  { label: 'Contact', href: '/contact' },
]

export const USEFUL = [
  ['Primăria Municipiului Deva', 'http://www.primariadeva.ro/'],
  ['Inspectoratul Școlar Județean Hunedoara', 'http://isj.hd.edu.ro/'],
  ['Direcția Județeană de Sport și Tineret Hunedoara', 'https://djsthunedoara.ro/'],
  ['Centrul de Cultură și Artă al Județului Hunedoara', 'http://ccajhd.ro/'],
  ['Teatrul de Artă Deva', 'http://teatruldeartadeva.ro/'],
  ['Biblioteca Județeană „Ovid Densușianu” Hunedoara-Deva', 'https://www.bibliotecadeva.ro/bj.htm'],
  ['Muzeul Civilizației Dacice și Romane Deva', 'http://www.mcdr.ro/'],
  ['Palatul Copiilor Deva', 'https://www.palatulcopiilordeva.ro/'],
  ['Radio România Cultural', 'http://www.radioromaniacultural.ro/'],
  ['E-Consultare', 'https://e-consultare.gov.ro'],
] as const

export const LAWS = [
  'Legea administrației publice locale nr. 215/2001, republicată',
  'Ordonanța nr. 51/1998 privind îmbunătățirea sistemului de finanțare a programelor, proiectelor și acțiunilor culturale',
  'Legea nr. 53/2003, republicată – Codul Muncii',
  'OUG nr. 118/2006 privind înființarea, organizarea și desfășurarea activității așezămintelor culturale',
  'Legea-cadru nr. 153/2017 privind salarizarea personalului plătit din fonduri publice',
  'Legea nr. 477/2004 privind Codul de conduită a personalului contractual din autoritățile și instituțiile publice',
  'Legea nr. 319/2006 a securității și sănătății în muncă',
  'Ordinul nr. 2193/2004 pentru aprobarea regulamentelor-cadru de organizare și funcționare a așezămintelor culturale',
  'Legea nr. 544/2001 privind liberul acces la informațiile de interes public',
  'Ordinul nr. 600/2018 privind aprobarea Codului controlului intern managerial al entităților publice',
]
