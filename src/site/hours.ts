import { addDays, DAYS, dayNumber, isHoliday, monthName, weekday, type DayHours, type Now } from './dates'

/** The museum's two seasons. It publishes nothing for 26 and 27 October. */
export const SEASONS = [
  { id: 'vara', label: '1 aprilie – 25 octombrie', hours: ['10:00', '18:00'] },
  { id: 'iarna', label: '28 octombrie – 31 martie', hours: ['09:00', '17:00'] },
] as const

export const seasonOn = (ymd: string) => {
  const day = ymd.slice(5)
  if (day >= '04-01' && day <= '10-25') return SEASONS[0]
  return day === '10-26' || day === '10-27' ? null : SEASONS[1]
}

/** null: closed. undefined: the museum has not published it, so nothing may be claimed. */
const hoursOn = (ymd: string): DayHours | undefined => {
  if (isHoliday(ymd)) return undefined
  if (weekday(ymd) < 2) return null
  const s = seasonOn(ymd)
  return s ? [s.hours[0], s.hours[1]] : undefined
}
/** 09:00 as the museum writes it, 9:00. */
export const short = (t: string) => t.replace(/^0/, '')
const min = (t: string) => Number(t.slice(0, 2)) * 60 + Number(t.slice(3))

export const openStatus = (now: Now): { open: boolean | null; text: string } => {
  if (isHoliday(now.ymd))
    return { open: null, text: 'Azi este sărbătoare legală: intrarea este liberă, dar confirmați programul la telefon' }
  const today = hoursOn(now.ymd)
  if (today === undefined) return { open: null, text: 'Pentru azi, confirmați programul la telefon' }
  if (today && now.minutes >= min(today[0]) && now.minutes < min(today[1]))
    return { open: true, text: `Deschis acum, până la ${today[1]}` }
  if (today && now.minutes < min(today[0])) return { open: false, text: `Închis acum. Se deschide azi, la\u00a0${short(today[0])}` }
  for (let i = 1; i < 8; i++) {
    const ymd = addDays(now.ymd, i)
    const h = hoursOn(ymd)
    // An unpublished day comes first: do not promise anything after it.
    if (h === undefined) break
    if (h) {
      const day = i === 1 ? 'mâine' : `${DAYS[weekday(ymd)]}, ${dayNumber(ymd)} ${monthName(ymd)}`
      return { open: false, text: `Închis acum. Se deschide ${day}, la\u00a0${short(h[0])}` }
    }
  }
  return { open: false, text: 'Închis acum. Pentru zilele următoare, confirmați programul la telefon' }
}
