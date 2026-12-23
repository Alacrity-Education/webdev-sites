import type { DayKey } from '@content/timetable'
import { DAYS, dayNumber, isHoliday, monthName, weekday, type Now } from './dates'

/** Which of the three timetables applies: legal holidays from Monday to Friday use the Saturday one,
 *  as the picture for Saturday says. */
export const dayKey = (ymd: string): DayKey => {
  const d = weekday(ymd)
  return d === 6 ? 'du' : d === 5 || isHoliday(ymd) ? 'sa' : 'lv'
}
export const todayText = ({ ymd }: Now) => `Azi, ${DAYS[weekday(ymd)]}, ${dayNumber(ymd)} ${monthName(ymd)}`
export const minutes = (t: string) => (t ? Number(t.split(':')[0]) * 60 + Number(t.split(':')[1]) : -1)
