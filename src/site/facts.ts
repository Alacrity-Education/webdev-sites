import type { MenuItem } from './components/SiteMenu'

export const OFFICIAL = 'http://fundatiasperanta.ro'
const UP = `${OFFICIAL}/wp-content/uploads`
export const SITE_NAME = 'Fundația de Dezvoltare Locală „Speranța”'
/** The day the official website was last read for this proposal. */
export const CHECKED = '22 decembrie 2026'

export const PHONE = { label: '0233\u00a0791\u00a0554', href: 'tel:+40233791554' }
export const EMAIL = 'office@fundatiasperanta.ro'
export const EMAIL_ORDERS = 'impactplus@fundatiasperanta.ro'
export const ADDRESS = 'Str. Slt. Radu Teoharie nr.\u00a02, 615200 Târgu\u00a0Neamț, județul\u00a0Neamț'
export const DIRECTIONS =
  'https://www.google.com/maps/search/?api=1&query=Strada+Slt.+Radu+Teoharie+2+T%C3%A2rgu+Neam%C8%9B'
export const CIF = '7970463'
export const IBAN = 'RO27 BTRL RONC RT0P 6651 3401'

export const NEWS_SITE = 'https://stiri.fundatiasperanta.ro/stiri/toate/'
export const FAPTE_VERZI = 'https://fapteverzi.ro/ro/cinesuntem/'
export const CONTRACT = `${UP}/2016/12/Contract-sponsorizare.doc`

export const CATALOGUES = [
  ['Oferta Impact Plus', 'produse și servicii, 2017', '14,3 MB', `${UP}/2017/04/Oferta-produse-si-servicii-Impact-Plus.pdf`],
  ['Produse marca Fapte Verzi', '2017', '4,1 MB', `${UP}/2017/05/catalog-produse-marca-Fapte-Verzi.pdf`],
  ['Catalog de primăvară', '2017', '4,3 MB', `${UP}/2017/03/catalog-de-primavara-2017.pdf`],
  ['Crăciun de poveste', '2017', '4,1 MB', `${UP}/2017/11/Craciun-de-poveste-2017_Catalog-produse.pdf`],
] as const

/** The official website's four menu items, with its "Categorii" list as groups between them. */
export const MENU: MenuItem[] = [
  { label: 'Acasă', href: '/' },
  {
    label: 'Cine suntem?',
    children: [
      { label: 'Despre fundație', href: '/cine-suntem' },
      { label: 'Cum suntem organizați', href: '/cine-suntem#structura' },
      { label: 'Parteneri', href: '/cine-suntem#parteneri' },
      { label: 'Rapoarte de activitate', href: '/rapoarte' },
    ],
  },
  { label: 'Servicii sociale', href: '/servicii-sociale' },
  {
    label: 'Produse și servicii',
    children: [
      { label: 'Ce realizăm', href: '/produse-si-servicii' },
      { label: 'Secția Accept', href: '/produse-si-servicii#accept' },
      { label: 'Secția Impact Plus', href: '/produse-si-servicii#impact-plus' },
      { label: 'Cataloage de produse', href: '/produse-si-servicii#cataloage' },
      { label: 'Fapte Verzi', href: FAPTE_VERZI, external: true },
    ],
  },
  { label: 'Proiecte', href: '/proiecte' },
  { label: 'Știri & Anunțuri', href: '/stiri' },
  { label: 'Contact', href: '/contact' },
]
export const SUPPORT = { label: 'Susține!', href: '/sustine' }
