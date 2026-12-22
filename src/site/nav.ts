import type { MenuItem, MenuLink } from './SiteMenu'

export const SITE_NAME = 'Teatrul Alexandru Davila Pitești'
export const OFFICIAL = 'https://www.teatruldavila.ro'
export const UPLOADS = `${OFFICIAL}/wp-content/uploads/`
/** The day the official website was read. */
export const READ = '22 decembrie 2026'
export const TICKETS = 'https://www.mystage.ro/#/f=0+0+0+teatrul-alexandru-davila_96+0'
export const AGENCY = { label: '0248 636 793', href: 'tel:+40248636793' }
export const PHONE = { label: '0248 216 647', href: 'tel:+40248216647' }
export const PHONE2 = { label: '0348 401 491', href: 'tel:+40348401491' }
export const EMAIL = 'secretariat@teatruldavila.ro'
/** Both names are printed on the theatre's posters. */
export const FACEBOOK = 'https://www.facebook.com/tadpitesti'
export const INSTAGRAM = 'https://www.instagram.com/TeatrulAlexandruDavilaPitesti'
/** The point the official contact page centres its map on. */
export const MAP = 'https://www.openstreetmap.org/?mlat=44.8591&mlon=24.8679#map=18/44.8591/24.8679'

/** Order and labels of the theatre's own menu. "Program" is its front page. */
export const NAV: MenuItem[] = [
  { label: 'Program', href: '/program' },
  {
    label: 'Despre noi',
    children: [
      { label: 'Despre teatru', href: '/despre' },
      { label: 'Scurt istoric', href: '/istoric' },
      { label: 'Sala Mare', href: '/sali#sala-mare' },
      { label: 'Sala Studio „Liviu Ciulei”', href: '/sali#sala-studio' },
      {
        label: 'Echipa',
        children: [
          { label: 'Conducerea', href: '/echipa#conducerea' },
          { label: 'Compartimentul Dramă „Liviu Ciulei”', href: '/echipa#drama' },
          { label: 'Compartimentul Revistă „Constantin Zărnescu”', href: '/echipa#revista' },
          { label: 'Soliști', href: '/echipa#solisti' },
          { label: 'Orchestră', href: '/echipa#orchestra' },
          { label: 'Balet', href: '/echipa#balet' },
          { label: 'Compartimentul Așchiuță', href: '/echipa#aschiuta' },
          { label: 'Colaboratori', href: '/echipa#colaboratori' },
        ],
      },
    ],
  },
  { label: 'Festivalul de Studio', href: '/festivalul-de-studio' },
  { label: 'Festivalul Liviu Ciulei', href: '/festivalul-liviu-ciulei' },
  { label: 'Repertoriu', href: '/repertoriu' },
  { label: 'Contact', href: '/contact' },
]
export const CTA: MenuLink = { label: 'Bilete', href: '/bilete' }

/** The two columns at the bottom of the official site. */
export const PUBLIC_INFO: MenuLink[] = [
  { label: 'Legislație', href: '/informatii-publice#legislatie' },
  { label: 'Organizare', href: '/informatii-publice#organizare' },
  { label: 'Carieră', href: '/informatii-publice#cariera' },
  { label: 'Rapoarte și studii', href: '/informatii-publice#rapoarte' },
  { label: 'Solicitare informații de interes public', href: '/informatii-publice#solicitare' },
  { label: 'Buget și bilanțuri contabile', href: '/informatii-publice#buget' },
  { label: 'Achiziții publice', href: '/informatii-publice#achizitii' },
  { label: 'Declarații de avere și de interese', href: '/informatii-publice#declaratii' },
  { label: 'Integritate instituțională', href: '/informatii-publice#integritate' },
  { label: 'Protecția datelor cu caracter personal', href: '/informatii-publice#date-personale' },
]
