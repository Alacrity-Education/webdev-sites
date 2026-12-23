'use client'

import { MOBILE, PHONE } from '@content/company'
import { pool, sauna } from '@content/hours'
import { addDays, DAYS, dayNumber, dayOn, monthName, todayInWeek, weekday, type DayHours, type Now } from '@/site/dates'
import { useNow } from '@/site/useNow'

import { Tel } from './Bits'

const cap = (s: string) => s[0]!.toUpperCase() + s.slice(1)
const span = (h: DayHours) => (h ? h.join('–') : 'închis')
const mins = (t: string) => Number(t.slice(0, 2)) * 60 + Number(t.slice(3))
const long = (ymd: string) => `${DAYS[weekday(ymd)]}, ${dayNumber(ymd)} ${monthName(ymd)}`
/** Around Christmas and New Year the complex may keep other hours, and it publishes none. */
const winterBreak = (ymd: string) => ymd.slice(5) >= '12-20' || ymd.slice(5) <= '01-08'

/** The day to show large: today, or tomorrow once today's hours are over. */
const next = (now: Now) => {
  const today = dayOn(now.ymd, pool)
  const over = today.hours && now.minutes >= mins(today.hours[1])
  return over ? { ymd: addDays(now.ymd, 1), when: 'Mâine' } : { ymd: now.ymd, when: 'Azi' }
}

export function Today() {
  const now = useNow()
  if (!now)
    return (
      <div className="today">
        <p className="today-day">Program de agrement</p>
        <p className="today-hours"><a href="#program">Vezi zilele</a></p>
        <p>Sunați înainte de vizită: <Tel n={PHONE} /></p>
      </div>
    )
  const { ymd, when } = next(now)
  const day = dayOn(ymd, pool)
  const holiday = day.kind === 'holiday'
  const s = sauna[weekday(ymd)]
  return (
    <div className="today">
      <p className="today-day">{when}, {long(ymd)}</p>
      {holiday ? (
        <p className="today-hours today-words">Sărbătoare legală</p>
      ) : (
        <p className="today-hours">{day.hours ? span(day.hours) : 'Închis'}</p>
      )}
      <p>
        {!holiday && day.hours && <>Bazin, agrement. {Array.isArray(s) && <>Saune: <span className="nowrap">{span(s)}</span>. </>}</>}
        {winterBreak(ymd) || holiday ? 'Programul de sărbători nu este publicat. ' : ''}
        Sunați înainte: <Tel n={PHONE} />
      </p>
    </div>
  )
}

export function Week() {
  const now = useNow()
  const mark = now && todayInWeek(now, pool)
  return (
    <table className="week">
      <thead>
        <tr><th scope="col">Ziua</th><th scope="col">Bazin, agrement</th><th scope="col">Saune</th></tr>
      </thead>
      <tbody>
        {DAYS.map((d, i) => {
          const s = sauna[i]!
          const here = mark?.row === i
          return (
            <tr key={d} data-today={(here && mark.usual) || undefined}>
              <th scope="row">{cap(d)}{here && <span className="mark"> {mark.usual ? 'azi' : 'azi, sărbătoare: sunați'}</span>}</th>
              <td>{span(pool.week[i]!)}</td>
              <td>{s === 'nepublicat' ? <><span aria-hidden="true">–</span><span className="hidden">nepublicat</span></> : span(s)}</td>
            </tr>
          )
        })}
      </tbody>
    </table>
  )
}

export const WeekNotes = () => (
  <p className="note">
    Marți și joi nu apar în programul saunelor. Programul pentru sărbătorile legale nu este publicat. Înainte de vizită, sunați la{' '}
    <Tel n={PHONE} /> sau <Tel n={MOBILE} />.
  </p>
)
