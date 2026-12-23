'use client'

import { card } from '@content/company'
import { holidays, kinds, LAST_DAY } from '@content/holidays'
import { DAYS, dayNumber, monthName, weekday } from '@/site/dates'
import { useNow } from '@/site/useNow'

import { Source, Tel } from './Bits'

/** Disappears by itself after its last day. */
export function HolidaySchedule({ picture }: { picture?: boolean }) {
  const today = useNow()?.ymd
  if (today && today > LAST_DAY) return null
  return (
    <section className="holiday" id="sarbatori" aria-labelledby="sarbatori-titlu">
      <div className={`wrap section ${picture ? 'holiday-row' : ''}`}>
        <div>
          <h2 id="sarbatori-titlu">Program de sărbători</h2>
          <p className="intro">24 decembrie 2026 – 8 ianuarie 2027</p>
          <ul className="days">
            {holidays.map(([ymd, kind]) => (
              <li key={ymd} data-kind={kind} data-today={ymd === today || undefined} data-past={(today && ymd < today) || undefined}>
                <time dateTime={ymd}><b>{dayNumber(ymd)} {monthName(ymd)}</b> <span className="weekday">{DAYS[weekday(ymd)]}{ymd === today && ', azi'}</span></time>
                <span className="kind">{kinds[kind]}</span>
              </li>
            ))}
          </ul>
          <p className="source">
            1, 6 și 7 ianuarie, sărbători legale, nu apar în programul publicat. Pentru zilele care lipsesc, sunați la <Tel />.
          </p>
          <Source page="" name="pagina principală transilvaniapost.ro" />
        </div>
        {picture && <img src={card.url} width={card.width} height={card.height} alt={card.alt} loading="lazy" />}
      </div>
    </section>
  )
}
