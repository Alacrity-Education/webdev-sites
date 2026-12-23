import type { DayKey } from '@content/timetable'
import { isHoliday, weekday } from './dates'

/** Which of the three timetables applies: legal holidays from Monday to Friday use the Saturday one,
 *  as the picture for Saturday says. */
export const dayKey = (ymd: string): DayKey => {
  const d = weekday(ymd)
  return d === 6 ? 'du' : d === 5 || isHoliday(ymd) ? 'sa' : 'lv'
}
