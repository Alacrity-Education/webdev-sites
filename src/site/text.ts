import { formatDate, monthName } from './dates'

export const ageRo = (s: { min: number; max?: number }) => (s.max ? `${s.min}–${s.max}\u00a0ani` : `de la ${s.min}\u00a0ani`)
export const ageEn = (s: { min: number; max?: number }) => (s.max ? `ages ${s.min}–${s.max}` : `ages ${s.min}+`)
export const minutesRo = (m?: number) => (m ? `${m}${m > 19 ? ' de' : ''} minute` : 'durată nepublicată')
export const minutesEn = (m?: number) => (m ? `${m} minutes` : 'running time not published')
export const premiereRo = (d: string) => (d.length === 7 ? `${monthName(`${d}-01`)} ${d.slice(0, 4)}` : formatDate(d))
export const premiereEn = (d: string) =>
  new Intl.DateTimeFormat('en-GB', { day: d.length > 7 ? 'numeric' : undefined, month: 'long', year: 'numeric', timeZone: 'UTC' })
    .format(new Date(`${d.length === 7 ? `${d}-01` : d}T12:00:00Z`))
/** Romanian counts: 1 spectacol, 7 spectacole, 32 de spectacole. */
export const count = (n: number, one: string, many: string) =>
  n === 1 ? `1 ${one}` : `${n}${n % 100 > 19 || (n > 0 && n % 100 === 0) ? ' de' : ''} ${many}`
