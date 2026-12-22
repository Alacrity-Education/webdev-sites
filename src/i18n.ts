import type { Lang } from '@/types'

/** Words of the interface. Nothing here may name the organisation: that belongs in content/. */
export const UI = {
  ro: {
    skip: 'Sari la conținut',
    homePage: 'pagina principală',
    menu: { nav: 'Meniu principal', open: 'Meniu', close: 'Închide', external: 'pe alt site' },
    footerMenu: 'Pagini',
    documents: 'Documente',
    external: 'pe alt site',
    call: 'Sunați la',
    address: 'Adresa',
    phones: 'Telefoane',
    email: 'E-mail',
    mapLink: 'Caută adresa în Google Maps',
    room: 'Cameră',
    price: 'Tarif',
    from: 'Intrare dinspre',
    route: 'Traseu',
    gap: 'De completat:',
    notFound: 'Pagina nu a fost găsită',
    notFoundText: 'Adresa nu există sau s-a schimbat (eroarea 404).',
    photo: 'vedeți fotografia mare',
    of: 'din',
    prev: 'Înapoi',
    next: 'Înainte',
    close: 'Închide',
  },
  en: {
    skip: 'Skip to content',
    homePage: 'home page',
    menu: { nav: 'Main menu', open: 'Menu', close: 'Close', external: 'on another site' },
    footerMenu: 'Pages',
    documents: 'Documents',
    external: 'on another site',
    call: 'Call',
    address: 'Address',
    phones: 'Phone',
    email: 'E-mail',
    mapLink: 'Search the address in Google Maps',
    room: 'Room',
    price: 'Rate',
    from: 'Coming from',
    route: 'Route',
    gap: 'To be completed:',
    notFound: 'Page not found',
    notFoundText: 'This address does not exist or has changed (error 404).',
    photo: 'open the large photo',
    of: 'of',
    prev: 'Previous',
    next: 'Next',
    close: 'Close',
  },
} satisfies Record<Lang, unknown>

const MONTHS = ['ianuarie', 'februarie', 'martie', 'aprilie', 'mai', 'iunie', 'iulie', 'august', 'septembrie', 'octombrie', 'noiembrie', 'decembrie']
const MONTHS_EN = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December']

/** "2013-03-02" gives "2 martie 2013". */
export const day = (iso: string, lang: Lang) => {
  const [y, m, d] = iso.split('-').map(Number) as [number, number, number]
  return [d, (lang === 'ro' ? MONTHS : MONTHS_EN)[m - 1], y].join('\u00a0')
}
