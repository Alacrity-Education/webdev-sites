export type Lang = 'ro' | 'hu'
export const LANGS: Lang[] = ['ro', 'hu']

/** Where each language lives, and the address of its news posts. */
export const BASE = { ro: '', hu: '/hu' } as const
export const NEWS = { ro: '/noutati', hu: '/hu/hirek' } as const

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
    name: 'Biblioteca Orășenească Săcueni',
    brand: ['Biblioteca Orășenească', 'Săcueni'],
    home: 'pagina principală',
    skip: 'Sari la conținut',
    menu: { nav: 'Meniu principal', open: 'Meniu', close: 'Închide', external: 'pe alt site' },
    otherLang: 'Magyar',
    otherLangTitle: 'Az oldal magyarul',
    external: 'site extern',
    missing: 'De completat de bibliotecă:',
    published: (date: string) => `Publicat pe blogul bibliotecii la ${date}`,
    allNews: 'Toate noutățile',
    original: 'Articolul original',
    poster: 'Afișul original',
    posts: (n: number) => (n === 1 ? '1 articol' : `${n} ${n % 100 === 0 || n % 100 > 19 ? 'de ' : ''}articole`),
    untitled: 'Fără titlu',
    disclaimer: 'Propunere de redesign realizată de Alacrity. Site neoficial; site-ul oficial:',
    notFound: 'Pagina nu a fost găsită',
    notFoundText: 'Adresa nu există sau a fost mutată. Încercați una dintre paginile de mai jos.',
  },
  hu: {
    name: 'Székelyhídi Városi Könyvtár',
    brand: ['Székelyhídi Városi', 'Könyvtár'],
    home: 'kezdőlap',
    skip: 'Ugrás a tartalomhoz',
    menu: { nav: 'Főmenü', open: 'Menü', close: 'Bezárás', external: 'másik webhelyen' },
    otherLang: 'Română',
    otherLangTitle: 'Pagina în limba română',
    external: 'külső webhely',
    missing: 'A könyvtár pótolja:',
    published: (date: string) => `Megjelent a könyvtár blogján: ${date}`,
    allNews: 'Minden hír',
    original: 'Az eredeti bejegyzés',
    poster: 'Az eredeti plakát',
    posts: (n: number) => `${n} bejegyzés`,
    untitled: 'Cím nélkül',
    disclaimer: 'Az Alacrity által készített weboldal-újratervezési javaslat. Nem hivatalos webhely; a hivatalos webhely:',
    notFound: 'Az oldal nem található',
    notFoundText: 'Ez a cím nem létezik, vagy az oldal elköltözött. Próbáld meg az alábbi oldalak egyikét.',
  },
}
