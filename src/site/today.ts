import type { DayKey } from '@content/routes'

import { isHoliday, weekday, type Now } from './dates'

export type Today = { day: DayKey; holiday: boolean }

/** Which published timetable applies to the current day in Romania. */
export const todayOf = (now: Now | null): Today | null => {
  if (!now) return null
  const w = weekday(now.ymd)
  return {
    day: w < 5 ? 'lv' : w === 5 ? 's' : 'd',
    holiday: isHoliday(now.ymd),
    }
}
