export type Lang = 'hu' | 'ro' | 'en'
/** Hungarian first, as on the centre's own website. */
export const LANGS: Lang[] = ['hu', 'ro', 'en']

/** Where each language lives. News posts exist only in Hungarian and Romanian. */
export const BASE = { hu: '', ro: '/ro', en: '/en' } as const
export const NEWS = { hu: '/hirek', ro: '/ro/noutati', en: '/en/news' } as const

/** Day on which the centre's website was last read. */
export const CHECKED = '2026-12-22'

const MONTHS = {
  hu: ['január', 'február', 'március', 'április', 'május', 'június', 'július', 'augusztus', 'szeptember', 'október', 'november', 'december'],
  ro: ['ianuarie', 'februarie', 'martie', 'aprilie', 'mai', 'iunie', 'iulie', 'august', 'septembrie', 'octombrie', 'noiembrie', 'decembrie'],
  en: ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'],
}

/** "8 septembrie" and "május 29" stay on one line. */
const DAY = new RegExp(`(\\d) (?=${[...MONTHS.ro, ...MONTHS.en].join('|')})|(${MONTHS.hu.join('|')}) (?=\\d)`, 'g')
export const keepDates = (s: string) => s.replace(DAY, '$1$2 ')

const split = (ymd: string) => ymd.split('-').map(Number) as [number, number, number]
/** Without the year: "október 27.", "27 octombrie". */
export const formatDay = (ymd: string, lang: Lang) => {
  const [, m, d] = split(ymd)
  const month = MONTHS[lang][m - 1]
  return lang === 'hu' ? `${month} ${d}.` : `${d} ${month}`
}
/** "2026. október 27.", "27 octombrie 2026". */
export const formatDate = (ymd: string, lang: Lang) =>
  lang === 'hu' ? `${ymd.slice(0, 4)}. ${formatDay(ymd, lang)}` : `${formatDay(ymd, lang)} ${ymd.slice(0, 4)}`
export const formatRange = (start: string, end: string | undefined, lang: Lang) => {
  if (!end || end === start) return formatDate(start, lang)
  const [, m1, d1] = split(start)
  const [, m2, d2] = split(end)
  if (m1 === m2)
    return lang === 'hu'
      ? `${start.slice(0, 4)}. ${MONTHS.hu[m1 - 1]} ${d1}–${d2}.`
      : `${d1}–${formatDate(end, lang)}`
  return lang === 'hu' ? `${formatDate(start, lang)} – ${formatDay(end, lang)}` : `${formatDay(start, lang)} – ${formatDate(end, lang)}`
}

/** Fixed words of the interface. Everything else is in content/. */
export const T = {
  hu: {
    own: 'Magyar',
    code: 'HU',
    name: 'Kovászna Megyei Művelődési Központ',
    brand: ['Kovászna Megyei', 'Művelődési Központ'],
    home: 'kezdőlap',
    skip: 'Ugrás a tartalomhoz',
    menu: { nav: 'Főmenü', open: 'Menü', close: 'Bezárás', external: 'másik webhelyen' },
    langs: 'Nyelvek',
    switchTo: 'Ez az oldal magyarul',
    switchHome: 'Ennek az oldalnak nincs magyar változata. Magyar kezdőlap',
    external: 'külső webhely',
    missing: 'A művelődési központ pótolja:',
    published: (date: string) => `Megjelent: ${date}`,
    allNews: 'Minden hír',
    original: 'Az eredeti hír a kultkov.ro oldalon',
    alsoIn: 'Ez a hír magyarul is megjelent:',
    notIn: { hu: '', ro: 'Ez a hír csak románul jelent meg.', en: '' },
    notInBoth: '',
    otherNews: 'Magyar nyelvű hírek',
    upcoming: 'Közelgő események',
    past: 'Lezajlott és korábban meghirdetett események',
    none: 'Jelenleg nincs meghirdetett esemény. Utoljára ellenőrizve:',
    ended: 'Véget ért',
    datePast: 'Az időpont elmúlt',
    running: 'Most zajlik',
    announced: 'A felhívás szerint',
    open: 'Nyitott',
    closed: 'A határidő lejárt',
    deadline: 'Határidő',
    who: 'Kinek szól',
    prizes: 'Díjak',
    price: 'Ár',
    soldOut: 'már nem kapható',
    disclaimer: 'Az Alacrity által készített weboldal-újratervezési javaslat. Nem hivatalos webhely; a hivatalos webhely:',
    notFound: 'Az oldal nem található',
    notFoundText: 'Ez a cím nem létezik, vagy az oldal elköltözött. Próbálja meg az alábbi oldalak egyikét.',
  },
  ro: {
    own: 'Română',
    code: 'RO',
    name: 'Centrul de Cultură al Județului Covasna',
    brand: ['Centrul de Cultură', 'al Județului Covasna'],
    home: 'pagina principală',
    skip: 'Sari la conținut',
    menu: { nav: 'Meniu principal', open: 'Meniu', close: 'Închide', external: 'pe alt site' },
    langs: 'Limbi',
    switchTo: 'Această pagină în limba română',
    switchHome: 'Această pagină nu există în română. Pagina principală în română',
    external: 'site extern',
    missing: 'De completat de Centrul de Cultură:',
    published: (date: string) => `Publicat: ${date}`,
    allNews: 'Toate noutățile',
    original: 'Știrea originală pe kultkov.ro',
    alsoIn: 'Știrea a apărut și în limba română:',
    notIn: { hu: 'Această știre a apărut numai în limba maghiară.', ro: '', en: '' },
    notInBoth: '',
    otherNews: 'Știri în limba română',
    upcoming: 'Evenimente viitoare',
    past: 'Evenimente încheiate sau anunțate anterior',
    none: 'În acest moment nu este anunțat niciun eveniment. Verificat ultima dată:',
    ended: 'Încheiat',
    datePast: 'Dată trecută',
    running: 'Are loc acum',
    announced: 'Conform anunțului',
    open: 'Deschis',
    closed: 'Termen depășit',
    deadline: 'Termen',
    who: 'Cui se adresează',
    prizes: 'Premii',
    price: 'Preț',
    soldOut: 'epuizată',
    disclaimer: 'Propunere de redesign realizată de Alacrity. Site neoficial; site-ul oficial:',
    notFound: 'Pagina nu a fost găsită',
    notFoundText: 'Adresa nu există sau a fost mutată. Încercați una dintre paginile de mai jos.',
  },
  en: {
    own: 'English',
    code: 'EN',
    name: 'Covasna County Cultural Center',
    brand: ['Covasna County', 'Cultural Center'],
    home: 'home page',
    skip: 'Skip to content',
    menu: { nav: 'Main menu', open: 'Menu', close: 'Close', external: 'on another website' },
    langs: 'Languages',
    switchTo: 'This page in English',
    switchHome: 'This page has no English version. English home page',
    external: 'external website',
    missing: 'To be completed by the Center:',
    published: (date: string) => `Published: ${date}`,
    allNews: 'All news',
    original: 'Original item on kultkov.ro',
    alsoIn: '',
    notIn: { hu: 'The Center published this item in Hungarian only.', ro: 'The Center published this item in Romanian only.', en: '' },
    notInBoth: 'The Center published this item in Hungarian and Romanian only.',
    otherNews: 'English pages',
    upcoming: 'Upcoming events',
    past: 'Past events',
    none: 'No event is announced at the moment. Last checked:',
    ended: 'Ended',
    datePast: 'Date passed',
    running: 'On now',
    announced: 'As announced',
    open: 'Open',
    closed: 'Deadline passed',
    deadline: 'Deadline',
    who: 'For',
    prizes: 'Prizes',
    price: 'Price',
    soldOut: 'no longer available',
    disclaimer: 'Redesign proposal by Alacrity. Unofficial site; official site:',
    notFound: 'Page not found',
    notFoundText: 'This address does not exist or the page has moved. Try one of the pages below.',
  },
}
