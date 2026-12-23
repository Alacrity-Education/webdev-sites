import type { Lang } from '@/types'

/** Words of the interface. Nothing here may name the organisation: that belongs in content/. */
export const UI = {
  ro: {
    skip: 'Sari la conținut',
    homePage: 'pagina principală',
    menu: { nav: 'Meniu principal', open: 'Meniu', close: 'Închide', external: 'pe alt site' },
    footerMenu: 'Pagini',
    documents: 'Pe site-ul oficial',
    external: 'pe alt site',
    call: 'Sunați la',
    address: 'Adresa',
    phone: 'Telefon',
    email: 'E⁠-⁠mail',
    company: 'Firma',
    gps: 'Coordonate GPS',
    mapLink: 'Deschide punctul GPS în Google Maps',
    room: 'Camera',
    now: 'acum',
    ratesOver: 'Perioadele de mai jos s-au încheiat. Cereți tariful la telefon.',
    gap: 'De completat:',
    notFound: 'Pagina nu a fost găsită',
    notFoundText: 'Adresa nu există sau s-a schimbat (eroarea 404).',
    photo: 'vedeți fotografia mare',
    of: 'din',
    prev: 'Înapoi',
    next: 'Înainte',
    close: 'Închide',
  },
} satisfies Record<Lang, unknown>

const MONTHS = ['ianuarie', 'februarie', 'martie', 'aprilie', 'mai', 'iunie', 'iulie', 'august', 'septembrie', 'octombrie', 'noiembrie', 'decembrie']

/** "2013-03-02" gives "2 martie 2013", on one line. */
export const day = (iso: string) => {
  const [y, m, d] = iso.split('-').map(Number) as [number, number, number]
  return [d, MONTHS[m - 1], y].join(' ')
}
