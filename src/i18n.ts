import type { Lang } from './types'

/** Every text that belongs to the components and not to one page. */
export const T = {
  hu: {
    home: '/', skip: 'Ugrás a tartalomhoz', homeLabel: 'Midan Impex, főoldal', call: 'Hívás:', external: 'másik weboldalon',
    menu: { nav: 'Főmenü', open: 'Menü', close: 'Bezárás', external: 'másik weboldalon' },
    other: { label: 'Română', short: 'RO', lang: 'ro' },
    seat: 'Székhely', mobile: 'Mobil', fax: 'Fax', email: 'E-mail', web: 'Web', pages: 'Oldalak', official: 'Hivatalos oldal',
    map: 'Cím keresése a Google Térképen', missing: 'Kiegészítendő', onPage: 'Termékcsoportok',
    ask: { title: 'Árajánlat: előbb telefonon', text: 'Az árat telefonos egyeztetés után, személyre szabott ajánlatban adja meg a cég.', label: 'Így kérhet ajánlatot', href: '/arajanlat' },
    calc: {
      product: 'Termék', m2: 'Falfelület (m²)', m: 'Magasság (m)', bad: 'Írjon be egy számot 0 és 100 000 között.', under: 'Egy raklapnál kevesebb',
      pieces: 'darab', about: 'kb. ', full: 'teljes raklap', and: 'és', left: 'darab', basis: 'Számolási alap', perM2: 'db/m²', perM: 'db/m', perPallet: 'db/raklap',
    },
    notice: 'Az Alacrity által készített arculati javaslat. Nem hivatalos oldal; a hivatalos oldal:',
  },
  ro: {
    home: '/ro', skip: 'Sari la conținut', homeLabel: 'Midan Impex, pagina de început', call: 'Sunați la', external: 'pe alt site',
    menu: { nav: 'Meniu principal', open: 'Meniu', close: 'Închide', external: 'pe alt site' },
    other: { label: 'Magyar', short: 'HU', lang: 'hu' },
    seat: 'Sediu', mobile: 'Mobil', fax: 'Fax', email: 'E-mail', web: 'Web', pages: 'Pagini', official: 'Site oficial',
    map: 'Căutați adresa pe Google Maps', missing: 'De completat', onPage: 'Grupe de produse',
    ask: { title: 'Oferta de preț: întâi la telefon', text: 'După consultarea telefonică, firma vă dă o ofertă de preț personalizată.', label: 'Cum cereți oferta', href: '/ro/oferta-de-pret' },
    calc: {
      product: 'Produs', m2: 'Suprafața peretelui (m²)', m: 'Înălțimea (m)', bad: 'Scrieți un număr între 0 și 100.000.', under: 'Mai puțin de un palet',
      pieces: 'bucăți', about: 'circa ', full: 'paleți plini', and: 'și', left: 'bucăți', basis: 'Bază de calcul', perM2: 'buc/m²', perM: 'buc/m', perPallet: 'buc/palet',
    },
    notice: 'Propunere de redesign realizată de Alacrity. Site neoficial; site-ul oficial:',
  },
} as const satisfies Record<Lang, unknown>
