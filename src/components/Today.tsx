'use client'

import type { Program } from '@/site/data'
import { addDays, dayNumber, DAYS, hoursOn, isHoliday, monthName, range, weekday, type Now } from '@/site/dates'
import { useNow } from '@/site/useNow'

type P = Pick<Program, 'season' | 'week' | 'special'>

const minutes = (t: string) => Number(t.split(':')[0]) * 60 + Number(t.split(':')[1])
const known = (ymd: string, p: P) => p.season.from <= ymd && ymd <= p.season.to
const listed = (ymd: string, p: P) => p.special.periods.some((s) => s.from <= ymd && ymd <= s.to)

const next = (now: Now, p: P) => {
  for (let i = 1; i <= 14; i++) {
    const ymd = addDays(now.ymd, i)
    if (!known(ymd, p)) return 'Programul care urmează nu este încă publicat aici.'
    const h = hoursOn(ymd, p)
    if (h) return `Se deschide ${i === 1 ? 'mâine' : `${DAYS[weekday(ymd)]}, ${dayNumber(ymd)} ${monthName(ymd)}`}, la ${h[0]}.`
  }
  return ''
}

const say = (now: Now, p: P): { big: string; small: string } => {
  if (!known(now.ymd, p)) return { big: 'Sunați înainte de vizită', small: 'Programul pentru această perioadă nu este încă publicat aici.' }
  const h = hoursOn(now.ymd, p)
  if (!h) return { big: 'Închis azi', small: next(now, p) }
  // Sărbătoare legală fără program anunțat: nu afirmăm că e deschis.
  if (isHoliday(now.ymd) && !listed(now.ymd, p))
    return { big: range(h), small: 'Azi este sărbătoare legală. Sunați înainte de vizită.' }
  if (now.minutes < minutes(h[0])) return { big: `Azi, ${range(h)}`, small: `Se deschide la ${h[0]}.` }
  if (now.minutes < minutes(h[1])) return { big: 'Deschis acum', small: `Azi, până la ${h[1]}.` }
  return { big: 'Închis acum', small: next(now, p) }
}

/** Starea de azi, calculată în browser după ora României. */
export function Today({ program }: { program: P }) {
  const now = useNow()
  const { big, small } = now
    ? say(now, program)
    : { big: range(program.week[1]!), small: `Marți–duminică. Luni, ${range(program.week[0]!)}.` }
  return (
    <>
      <span className="fact-big">{big}</span>
      <span>{small}</span>
    </>
  )
}

/** Se vede numai până trece perioada anunțată. */
export function Until({ date, children }: { date: string; children: React.ReactNode }) {
  const now = useNow()
  return now && now.ymd > date ? null : <>{children}</>
}
