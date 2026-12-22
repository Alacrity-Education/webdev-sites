/** Languages, addresses and interface words. Page copy lives in ./pages. */
export type Lang = 'ro' | 'hu'
export type Two = { ro: string; hu: string }

/** Every page, with its address in each language. The switcher uses these pairs. */
export const ROUTES = {
  home: { ro: '/', hu: '/hu' },
  program: { ro: '/program', hu: '/hu/musor' },
  subscriptions: { ro: '/abonamente', hu: '/hu/berletek' },
  clubs: { ro: '/cercuri', hu: '/hu/szakkorok' },
  theatre: { ro: '/teatrul', hu: '/hu/szinhaz' },
  about: { ro: '/despre', hu: '/hu/rolunk' },
  contact: { ro: '/contact', hu: '/hu/kapcsolat' },
  notice: { ro: '/despre-propunere', hu: '/hu/a-javaslatrol' },
} satisfies Record<string, Two>
export type RouteKey = keyof typeof ROUTES
export const eventPath = (slug: string): Two => ({
  ro: `/program/${slug}`,
  hu: `/hu/musor/${slug}`,
})

export const NAV: { key: RouteKey; label: Two }[] = [
  { key: 'program', label: { ro: 'Program', hu: 'Műsor' } },
  { key: 'subscriptions', label: { ro: 'Abonamente', hu: 'Bérletek' } },
  { key: 'clubs', label: { ro: 'Cercuri', hu: 'Szakkörök' } },
  { key: 'theatre', label: { ro: 'Teatrul', hu: 'Színház' } },
  { key: 'about', label: { ro: 'Despre noi', hu: 'Rólunk' } },
  { key: 'contact', label: { ro: 'Contact', hu: 'Kapcsolat' } },
]

export const SITE_NAME: Two = { ro: 'Centrul Cultural Carei', hu: 'Nagykárolyi Művelődési Központ' }
export const OFFICIAL = 'https://www.culturacarei.ro/'
export const MAP =
  'https://www.openstreetmap.org/search?query=Strada%20Iuliu%20Maniu%2012%2C%20Carei'
export const PHONE = { label: '0261 865 006', href: 'tel:+40261865006' }
export const BOOKING = { label: '0742 021 668', href: 'tel:+40742021668' }
export const EMAIL = 'culturacarei@yahoo.com'

export type Kind = 'teatru' | 'muzica' | 'film' | 'copii' | 'familie'
export const KINDS: Record<Kind, Two> = {
  teatru: { ro: 'Teatru', hu: 'Színház' },
  muzica: { ro: 'Muzică', hu: 'Zene' },
  film: { ro: 'Film', hu: 'Film' },
  copii: { ro: 'Păpuși și copii', hu: 'Báb és gyerek' },
  familie: { ro: 'Familie și ateliere', hu: 'Család és műhely' },
}
export const VENUES: Record<string, Two> = {
  teatru: { ro: 'Teatrul Municipal Carei', hu: 'Nagykárolyi Városi Színház' },
  deak: {
    ro: 'Sala Deák Endre, Centrul Cultural Carei',
    hu: 'Deák Endre terem, Nagykárolyi Művelődési Központ',
  },
  centru: { ro: 'Centrul Cultural Carei', hu: 'Nagykárolyi Művelődési Központ' },
  castel: { ro: 'Castelul Károlyi, Carei', hu: 'Károlyi-kastély, Nagykároly' },
  thermalis: {
    ro: 'Ștrandul termal „Thermalis Resort & Events” (intrarea din spate)',
    hu: '„Thermalis Resort & Events” termálstrand (hátsó bejárat)',
  },
}
export const LANGS: Record<Lang, Two> = {
  ro: { ro: 'în română', hu: 'románul' },
  hu: { ro: 'în maghiară', hu: 'magyarul' },
}

const MONTHS = {
  ro: ['ianuarie', 'februarie', 'martie', 'aprilie', 'mai', 'iunie', 'iulie', 'august', 'septembrie', 'octombrie', 'noiembrie', 'decembrie'],
  hu: ['január', 'február', 'március', 'április', 'május', 'június', 'július', 'augusztus', 'szeptember', 'október', 'november', 'december'],
}
const DAYS = {
  ro: ['duminică', 'luni', 'marți', 'miercuri', 'joi', 'vineri', 'sâmbătă'],
  hu: ['vasárnap', 'hétfő', 'kedd', 'szerda', 'csütörtök', 'péntek', 'szombat'],
}
/** Reads the local date written in the file, so the machine's time zone never matters. */
const parts = (at: string) => {
  const [y, m, d] = at.slice(0, 10).split('-').map(Number) as [number, number, number]
  return { y, m, d, day: new Date(Date.UTC(y, m - 1, d)).getUTCDay() }
}
export const fmtDate = (at: string, lang: Lang) => {
  const { y, m, d, day } = parts(at)
  return lang === 'ro'
    ? `${DAYS.ro[day]}, ${d} ${MONTHS.ro[m - 1]} ${y}`
    : `${y}. ${MONTHS.hu[m - 1]} ${d}., ${DAYS.hu[day]}`
}
export const fmtDay = (at: string, lang: Lang) => {
  const { y, m, d } = parts(at)
  return lang === 'ro' ? `${d} ${MONTHS.ro[m - 1]} ${y}` : `${y}. ${MONTHS.hu[m - 1]} ${d}.`
}
export const fmtMonth = (ym: string, lang: Lang) => {
  const [y, m] = ym.split('-').map(Number) as [number, number]
  return lang === 'ro' ? `${MONTHS.ro[m - 1]} ${y}` : `${y}. ${MONTHS.hu[m - 1]}`
}
export const fmtTime = (at: string) => at.slice(11, 16).replace(':', '.')
export const fmtHour = (at: string, lang: Lang) =>
  lang === 'ro' ? `ora\u00a0${fmtTime(at)}` : `${fmtTime(at)}\u00a0óra`
