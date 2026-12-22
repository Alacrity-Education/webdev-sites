import type { Lang } from './routes'

const MONTHS = {
  ro: ['ianuarie', 'februarie', 'martie', 'aprilie', 'mai', 'iunie', 'iulie', 'august', 'septembrie', 'octombrie', 'noiembrie', 'decembrie'],
  hu: ['január', 'február', 'március', 'április', 'május', 'június', 'július', 'augusztus', 'szeptember', 'október', 'november', 'december'],
}
export const month = (lang: Lang, iso: string) => MONTHS[lang][Number(iso.slice(5, 7)) - 1]

/** "28 octombrie 2026", "2026. október 28." */
export const longDate = (lang: Lang, iso: string) => {
  const day = Number(iso.slice(8, 10)), year = iso.slice(0, 4)
  return lang === 'ro' ? `${day} ${month(lang, iso)} ${year}` : `${year}. ${month(lang, iso)} ${day}.`
}
export const dayMonth = (lang: Lang, iso: string) => {
  const day = Number(iso.slice(8, 10))
  return lang === 'ro' ? `${day} ${month(lang, iso)}` : `${month(lang, iso)} ${day}.`
}
/** Today's date in Romania, "2026-12-22". */
export const today = () => new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Bucharest' }).format(new Date())
