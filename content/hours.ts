import type { DayHours, Hours } from '@/site/dates'

/** "PROGRAM AGREMENT - PUBLIC" on the official home page. It says nothing about legal holidays. */
export const pool: Hours = {
  week: [
    ['13:00', '20:30'],
    ['07:00', '20:30'],
    ['10:00', '20:30'],
    ['10:00', '20:30'],
    ['07:00', '20:30'],
    ['10:00', '15:00'],
    null,
  ],
  special: { periods: [] },
  holidays: 'ask',
}

/** "PROGRAM SAUNE", same page. Tuesday and Thursday are not in it, which is not the same as closed. */
export const sauna: (DayHours | 'nepublicat')[] = [
  ['17:00', '20:30'],
  'nepublicat',
  ['17:00', '20:30'],
  'nepublicat',
  ['17:00', '20:30'],
  ['12:00', '15:00'],
  null,
]
