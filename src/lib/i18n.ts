export type Lang = 'hu' | 'ro' | 'en'
/** Hungarian first: it is the main language of the museum's own website. */
export const LANGS: Lang[] = ['hu', 'ro', 'en']
export const BASE = { hu: '', ro: '/ro', en: '/en' } as const
export const home = (lang: Lang) => BASE[lang] || '/'

export const MONTHS = {
  hu: ['január', 'február', 'március', 'április', 'május', 'június', 'július', 'augusztus', 'szeptember', 'október', 'november', 'december'],
  ro: ['ianuarie', 'februarie', 'martie', 'aprilie', 'mai', 'iunie', 'iulie', 'august', 'septembrie', 'octombrie', 'noiembrie', 'decembrie'],
  en: ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'],
}
/** Monday first. */
export const DAYS = {
  hu: ['hétfő', 'kedd', 'szerda', 'csütörtök', 'péntek', 'szombat', 'vasárnap'],
  ro: ['luni', 'marți', 'miercuri', 'joi', 'vineri', 'sâmbătă', 'duminică'],
  en: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
}

/** "8 septembrie", "május 29" and "5 October" stay on one line. */
const DAY = new RegExp(`(\\d) (?=${[...MONTHS.ro, ...MONTHS.en].join('|')})|(${MONTHS.hu.join('|')}) (?=\\d)`, 'g')
export const keepDates = (s: string) => s.replace(DAY, '$1$2\u00a0')

const split = (ymd: string) => ymd.split('-').map(Number) as [number, number, number]

/** "2027. január 31.", "31 ianuarie 2027", "31 January 2027". */
export const formatDate = (ymd: string, lang: Lang) => {
  const [y, m, d] = split(ymd)
  const month = MONTHS[lang][m - 1]
  return lang === 'hu' ? `${y}. ${month} ${d}.` : `${d} ${month} ${y}`
}
export const formatDay = (ymd: string, lang: Lang) => {
  const [, m, d] = split(ymd)
  return lang === 'hu' ? `${MONTHS.hu[m - 1]} ${d}.` : `${d} ${MONTHS[lang][m - 1]}`
}
export const formatRange = (start: string, end: string, lang: Lang) => {
  const sameYear = start.slice(0, 4) === end.slice(0, 4)
  if (lang === 'hu') return `${formatDate(start, lang)} – ${sameYear ? formatDay(end, lang) : formatDate(end, lang)}`
  return `${sameYear ? formatDay(start, lang) : formatDate(start, lang)} – ${formatDate(end, lang)}`
}

/** Fixed words of the interface. Everything else is in content/. */
export const T = {
  hu: {
    name: 'Haáz Rezső Múzeum',
    brand: ['Haáz Rezső', 'Múzeum', 'Székelyudvarhely'],
    home: 'kezdőlap',
    skip: 'Ugrás a tartalomhoz',
    menu: { nav: 'Főmenü', open: 'Menü', close: 'Bezárás', external: 'másik webhelyen' },
    langs: 'Nyelv',
    external: 'külső webhely',
    missing: 'A múzeum pótolja:',
    more: 'Részletek',
    original: 'Az eredeti oldal',
    disclaimer: 'Az Alacrity által készített weboldal-újratervezési javaslat. Nem hivatalos webhely; a hivatalos webhely:',
    notFound: 'Az oldal nem található',
    notFoundText: 'Ez a cím nem létezik, vagy az oldal elköltözött. Az alábbi oldalakról továbbjuthat.',
    onView: (d: string) => `Látogatható ${d.replace(/\.$/, '')}-ig`,
    soon: (d: string) => `Megnyílik: ${d}`,
    ended: 'A kiállítás véget ért',
    dates: 'Időpont',
    place: 'Helyszín',
    hours: 'Nyitvatartás',
    now: 'most érvényes',
    weekend: 'Szombat–vasárnap',
    weekdays: 'Kedd–péntek',
    noWeekend: 'nincs közzétéve',
    showAll: (n: number) => `A teljes lista: további ${n} cím`,
    open: (h: string) => [`Most nyitva`, `ma ${h}-ig`],
    opensToday: (h: string) => [`Most zárva`, `ma ${h}-kor nyit`],
    opensOn: (day: string, h: string) => [`Most zárva`, `legközelebb: ${day}, ${h}`],
    holiday: (day: string, h: string) => [`Ünnepnap, a múzeum zárva`, `legközelebb: ${day}, ${h}`],
    unknown: ['Hétvégi nyitvatartás nincs közzétéve', 'érdeklődjön telefonon'],
    tomorrow: 'holnap',
  },
  ro: {
    name: 'Muzeul Haáz Rezső',
    brand: ['Muzeul', 'Haáz Rezső', 'Odorheiu Secuiesc'],
    home: 'pagina principală',
    skip: 'Sari la conținut',
    menu: { nav: 'Meniu principal', open: 'Meniu', close: 'Închide', external: 'pe alt site' },
    langs: 'Limba',
    external: 'site extern',
    missing: 'De completat de muzeu:',
    more: 'Detalii',
    original: 'Pagina originală',
    disclaimer: 'Propunere de redesign realizată de Alacrity. Site neoficial; site-ul oficial:',
    notFound: 'Pagina nu a fost găsită',
    notFoundText: 'Adresa nu există sau pagina a fost mutată. Puteți continua de aici.',
    onView: (d: string) => `Deschisă până la ${d}`,
    soon: (d: string) => `Se deschide la ${d}`,
    ended: 'Expoziție încheiată',
    dates: 'Perioada',
    place: 'Locul',
    hours: 'Program',
    now: 'în vigoare acum',
    weekend: 'Sâmbătă–duminică',
    weekdays: 'Marți–vineri',
    noWeekend: 'nepublicat',
    showAll: (n: number) => `Lista completă: încă ${n} ${n % 100 === 0 || n % 100 > 19 ? 'de ' : ''}titluri`,
    open: (h: string) => [`Deschis acum`, `azi până la ${h}`],
    opensToday: (h: string) => [`Închis acum`, `se deschide azi la ${h}`],
    opensOn: (day: string, h: string) => [`Închis acum`, `se deschide ${day}, la ${h}`],
    holiday: (day: string, h: string) => [`Zi de sărbătoare, muzeul este închis`, `se deschide ${day}, la ${h}`],
    unknown: ['Programul de weekend nu este publicat', 'întrebați la telefon'],
    tomorrow: 'mâine',
  },
  en: {
    name: 'Haáz Rezső Museum',
    brand: ['Haáz Rezső', 'Museum', 'Odorheiu Secuiesc'],
    home: 'home page',
    skip: 'Skip to content',
    menu: { nav: 'Main menu', open: 'Menu', close: 'Close', external: 'on another website' },
    langs: 'Language',
    external: 'external website',
    missing: 'For the museum to supply:',
    more: 'Details',
    original: 'Original page',
    disclaimer: 'Redesign proposal made by Alacrity. Unofficial website; the official website:',
    notFound: 'Page not found',
    notFoundText: 'This address does not exist, or the page has moved. You can continue from here.',
    onView: (d: string) => `On view until ${d}`,
    soon: (d: string) => `Opens on ${d}`,
    ended: 'This exhibition has ended',
    dates: 'Dates',
    place: 'Place',
    hours: 'Opening hours',
    now: 'in force now',
    weekend: 'Saturday–Sunday',
    weekdays: 'Tuesday–Friday',
    noWeekend: 'not published',
    showAll: (n: number) => `Full list: ${n} more titles`,
    open: (h: string) => [`Open now`, `until ${h} today`],
    opensToday: (h: string) => [`Closed now`, `opens today at ${h}`],
    opensOn: (day: string, h: string) => [`Closed now`, `opens ${day} at ${h}`],
    holiday: (day: string, h: string) => [`Public holiday, the museum is closed`, `opens ${day} at ${h}`],
    unknown: ['Weekend hours are not published', 'please ask by phone'],
    tomorrow: 'tomorrow',
  },
}
