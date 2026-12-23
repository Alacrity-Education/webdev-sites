import type { DayKey } from '@content/routes'

import { isHoliday, weekday, type Now } from './dates'

export type Today = { day: DayKey; holiday: boolean; clock: string }

/** Which published timetable applies to the current day in Romania. */
export const todayOf = (now: Now | null): Today | null => {
  if (!now) return null
  const w = weekday(now.ymd)
  const two = (n: number) => String(n).padStart(2, '0')
  return {
    day: w < 5 ? 'lv' : w === 5 ? 's' : 'd',
    holiday: isHoliday(now.ymd),
    clock: `${two(Math.floor(now.minutes / 60))}:${two(now.minutes % 60)}`,
  }
}
/** The first time still to come. Nothing on legal holidays: no timetable is published for them. */
export const nextOf = (times: (string | null)[], today: Today | null, day: DayKey, school?: boolean) =>
  today && today.day === day && !today.holiday && !school
    ? times.filter((t): t is string => !!t).sort().find((t) => t >= today.clock)
    : undefined
