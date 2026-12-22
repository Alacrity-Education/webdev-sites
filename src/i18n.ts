import type { Lang } from './types'

/** Every text that belongs to the components and not to one page. */
export const T = {
  ro: {
    home: '/', skip: 'Sari la conținut', homeLabel: 'Nokiplast, pagina de început', call: 'Sunați la', external: 'pe alt site',
    menu: { nav: 'Meniu principal', open: 'Meniu', close: 'Închide', external: 'pe alt site' },
    other: { label: 'Magyar', lang: 'hu' }, workplace: 'Punct de lucru', phone: 'Tel./fax', pages: 'Pagini',
    enlarge: 'Măriți fotografia: ', enlarged: 'Fotografie mărită', prev: 'Înapoi', next: 'Înainte', close: 'Închideți', of: 'din',
    missing: 'De completat', width: 'lățime', height: 'înălțime', map: 'Arată harta', mapNote: 'Harta se încarcă de la Google abia după ce apăsați.', mapTitle: 'Harta: Sc Nokiplast Srl, Salonta',
    email: 'Scrieți un e-mail', offer: { title: 'Vreți un preț?', text: 'Trimiteți dimensiunile, culoarea dorită și tipul de sticlă, iar firma vă contactează.', label: 'Cere ofertă', href: '/cere-oferta' },
    notPublished: 'nepublicat',
  },
  hu: {
    home: '/hu', skip: 'Ugrás a tartalomhoz', homeLabel: 'Nokiplast, főoldal', call: 'Hívás:', external: 'másik weboldalon',
    menu: { nav: 'Főmenü', open: 'Menü', close: 'Bezárás', external: 'másik weboldalon' },
    other: { label: 'Română', lang: 'ro' }, workplace: 'Munkapont', phone: 'Tel./fax', pages: 'Oldalak',
    enlarge: 'Fotó nagyítása: ', enlarged: 'Nagyított fotó', prev: 'Előző', next: 'Következő', close: 'Bezárás', of: '/',
    missing: 'Kiegészítendő', width: 'szélesség', height: 'magasság', map: 'Térkép megnyitása', mapNote: 'A térkép csak kattintás után töltődik be a Google oldaláról.', mapTitle: 'Térkép: Sc Nokiplast Srl, Nagyszalonta',
    email: 'E-mail írása', offer: { title: 'Árajánlatot szeretne?', text: 'Küldje el a méreteket, a kívánt színt és az üveg típusát, a cég pedig felveszi Önnel a kapcsolatot.', label: 'Árajánlatkérés', href: '/hu/arajanlatkeres' },
    notPublished: 'nincs közzétéve',
  },
} as const satisfies Record<Lang, unknown>
