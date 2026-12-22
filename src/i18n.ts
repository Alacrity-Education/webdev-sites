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
    write: 'Scrieți un e-mail',
    address: 'Adresa',
    phones: 'Telefon',
    email: 'E-mail',
    fax: 'Fax',
    mapLink: 'Caută adresa în Google Maps',
    bigMap: 'Deschide harta mare',
    room: 'Camera',
    people: 'Persoane',
    price: 'Tarif',
    beds: 'Paturi',
    see: 'Vedeți camera',
    others: 'Celelalte camere',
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
    write: 'Write an e-mail',
    address: 'Address',
    phones: 'Phone',
    email: 'E-mail',
    fax: 'Fax',
    mapLink: 'Search the address in Google Maps',
    bigMap: 'Open the large map',
    room: 'Room',
    people: 'Guests',
    price: 'Price',
    beds: 'Beds',
    see: 'See the room',
    others: 'The other rooms',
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
  return [d, (lang === 'ro' ? MONTHS : MONTHS_EN)[m - 1], y].join(' ')
}
