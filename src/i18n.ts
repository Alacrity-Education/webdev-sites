import type { Lang } from './types'

/** Every text that belongs to the components and not to one page. */
export const T = {
  ro: {
    name: 'Română', home: '/', skip: 'Sari la conținut', homeLabel: 'Kárpát-Fa, pagina de început', call: 'Sunați la', external: 'pe alt site', languages: 'Alte limbi',
    menu: { nav: 'Meniu principal', open: 'Meniu', close: 'Închide', external: 'pe alt site' },
    address: 'Adresă', phone: 'Telefon', mobile: 'Mobil', pages: 'Pagini', map: 'Căutați Zetea pe hartă',
    enlarge: 'Măriți fotografia: ', enlarged: 'Fotografie mărită', prev: 'Înapoi', next: 'Înainte', close: 'Închideți', of: 'din',
    missing: 'De completat', write: 'Scrieți un e-mail',
    dated: 'Informații publicate de firmă în 2007. Confirmați la telefon sau prin e-mail ce este valabil acum.',
    offer: { title: 'Aveți un plan sau o idee?', text: 'Fiecare casă se face după un proiect propriu. Spuneți-ne ce doriți să construiți și cereți oferta la telefon sau prin e-mail.' },
  },
  hu: {
    name: 'Magyar', home: '/hu', skip: 'Ugrás a tartalomhoz', homeLabel: 'Kárpát-Fa, főoldal', call: 'Hívás:', external: 'másik weboldalon', languages: 'Más nyelvek',
    menu: { nav: 'Főmenü', open: 'Menü', close: 'Bezárás', external: 'másik weboldalon' },
    address: 'Cím', phone: 'Telefon', mobile: 'Mobil', pages: 'Oldalak', map: 'Zetelaka keresése a térképen',
    enlarge: 'Fotó nagyítása: ', enlarged: 'Nagyított fotó', prev: 'Előző', next: 'Következő', close: 'Bezárás', of: '/',
    missing: 'Kiegészítendő', write: 'E-mail írása',
    dated: 'A cég 2007-ben közzétett adatai. Telefonon vagy e-mailben egyeztesse, mi érvényes ma.',
    offer: { title: 'Van terve vagy ötlete?', text: 'Minden ház egyedi terv alapján készül. Mondja el, mit szeretne építeni, és kérjen ajánlatot telefonon vagy e-mailben.' },
  },
  en: {
    name: 'English', home: '/en', skip: 'Skip to content', homeLabel: 'Kárpát-Fa, home page', call: 'Call', external: 'on another site', languages: 'Other languages',
    menu: { nav: 'Main menu', open: 'Menu', close: 'Close', external: 'on another site' },
    address: 'Address', phone: 'Phone', mobile: 'Mobile', pages: 'Sections', map: 'Find Zetea on the map',
    enlarge: 'Enlarge photo: ', enlarged: 'Enlarged photo', prev: 'Previous', next: 'Next', close: 'Close', of: 'of',
    missing: 'To be supplied', write: 'Write an e-mail',
    dated: 'Published by the company in 2007. Please confirm by phone or e-mail what applies now.',
    offer: { title: 'Do you have a plan or an idea?', text: 'Every house is made to its own design. Tell us what you would like to build and ask for an offer by phone or e-mail.' },
  },
} as const satisfies Record<Lang, unknown>
