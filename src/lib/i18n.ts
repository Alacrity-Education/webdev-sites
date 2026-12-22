export type Lang = 'ro' | 'hu'
export const LANGS: Lang[] = ['ro', 'hu']

/** Where each language lives, and the address of its news posts. */
export const BASE = { ro: '', hu: '/hu' } as const
export const NEWS = { ro: '/actualitati', hu: '/hu/aktualis' } as const

const MONTHS = {
  ro: ['ianuarie', 'februarie', 'martie', 'aprilie', 'mai', 'iunie', 'iulie', 'august', 'septembrie', 'octombrie', 'noiembrie', 'decembrie'],
  hu: ['január', 'február', 'március', 'április', 'május', 'június', 'július', 'augusztus', 'szeptember', 'október', 'november', 'december'],
}

/** "8 septembrie" and "május 29" stay on one line. */
const DAY = new RegExp(`(\\d) (?=${MONTHS.ro.join('|')})|(${MONTHS.hu.join('|')}) (?=\\d)`, 'g')
export const keepDates = (s: string) => s.replace(DAY, '$1$2\u00a0')

/** "27 octombrie 2026", and in Hungarian "2026. október 27.". */
export const formatDate = (ymd: string, lang: Lang) => {
  const [y, m, d] = ymd.split('-').map(Number) as [number, number, number]
  const month = MONTHS[lang][m - 1]
  return lang === 'hu' ? `${y}. ${month} ${d}.` : `${d} ${month} ${y}`
}
export const formatDay = (ymd: string, lang: Lang) => {
  const [, m, d] = ymd.split('-').map(Number) as [number, number, number]
  return lang === 'hu' ? `${MONTHS.hu[m - 1]} ${d}.` : `${d} ${MONTHS.ro[m - 1]}`
}

/** Fixed words of the interface. Everything else is in content/. */
export const T = {
  ro: {
    name: 'Biblioteca Județeană „Kájoni János”',
    home: 'pagina principală',
    skip: 'Sari la conținut',
    menu: { nav: 'Meniu principal', open: 'Meniu', close: 'Închide', external: 'pe alt site' },
    otherLang: 'Magyar',
    otherLangTitle: 'Az oldal magyarul',
    external: 'site extern',
    missing: 'De completat de bibliotecă:',
    usual: 'Luni–vineri',
    ordinary: 'Program obișnuit, luni–vineri',
    seeHours: 'Joi, vineri și de sărbători: vedeți programul',
    day: 'Ziua',
    time: 'Program',
    today: 'azi',
    todayHoliday: 'azi, sărbătoare legală: sunați înainte',
    todaySpecial: 'azi, program special:',
    section: 'Secția',
    floor: 'Unde',
    eventAt: (date: string, time: string) => `${date}, ora ${time.replace(':', '.')}`,
    details: 'Anunțul bibliotecii',
    published: (date: string) => `Publicat de bibliotecă la ${date}`,
    allNews: 'Toate noutățile',
    original: 'Articolul pe site-ul bibliotecii',
    catalog: {
      name: 'Căutare în catalogul online',
      label: 'Caută în catalogul online',
      hint: 'Titlu, autor sau subiect',
      button: 'Caută',
      where: 'Biblioteca',
      here: 'Biblioteca Județeană Kájoni János',
      all: 'Toate bibliotecile din catalog',
      note: 'Rezultatele se deschid pe site-ul oficial.',
    },
    disclaimer: 'Propunere de redesign realizată de Alacrity. Site neoficial; site-ul oficial:',
    notFound: 'Pagina nu a fost găsită',
    notFoundText: 'Adresa nu există sau a fost mutată. Încercați una dintre paginile de mai jos.',
  },
  hu: {
    name: 'Kájoni János Megyei Könyvtár',
    home: 'kezdőlap',
    skip: 'Ugrás a tartalomhoz',
    menu: { nav: 'Főmenü', open: 'Menü', close: 'Bezárás', external: 'másik webhelyen' },
    otherLang: 'Română',
    otherLangTitle: 'Pagina în limba română',
    external: 'külső webhely',
    missing: 'A könyvtár pótolja:',
    usual: 'Hétfő–péntek',
    ordinary: 'Rendes nyitvatartás, hétfő–péntek',
    seeHours: 'Csütörtökön, pénteken és ünnepnapokon: részletek',
    day: 'Nap',
    time: 'Nyitvatartás',
    today: 'ma',
    todayHoliday: 'ma munkaszüneti nap: érdeklődjön telefonon',
    todaySpecial: 'ma eltérő nyitvatartás:',
    section: 'Részleg',
    floor: 'Hol',
    eventAt: (date: string, time: string) => `${date} ${time}`,
    details: 'A könyvtár meghívója',
    published: (date: string) => `A könyvtár közzétette: ${date}`,
    allNews: 'Minden hír',
    original: 'A cikk a könyvtár honlapján',
    catalog: {
      name: 'Keresés az online katalógusban',
      label: 'Keresés az online katalógusban',
      hint: 'Cím, szerző vagy téma',
      button: 'Keresés',
      where: 'Könyvtár',
      here: 'Kájoni János Megyei Könyvtár',
      all: 'A katalógus összes könyvtára',
      note: 'A találatok a hivatalos honlapon nyílnak meg.',
    },
    disclaimer: 'Az Alacrity által készített weboldal-újratervezési javaslat. Nem hivatalos webhely; a hivatalos webhely:',
    notFound: 'Az oldal nem található',
    notFoundText: 'Ez a cím nem létezik, vagy az oldal elköltözött. Próbálja meg az alábbi oldalak egyikét.',
  },
}
