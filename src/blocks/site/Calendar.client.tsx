'use client'
import React, { useState } from 'react'

import { count } from '@/components/site/dates'
import type { Competition } from '@/components/site/content'

type Event = Competition & { year: string; when: string }

const ALL = 'toate'
const uniq = (a: string[]) => [...new Set(a)]

export const CalendarFilter: React.FC<{ events: Event[] }> = ({ events }) => {
  const [year, setYear] = useState(ALL)
  const [discipline, setDiscipline] = useState(ALL)
  const shown = events.filter(
    (e) => (year === ALL || e.year === year) && (discipline === ALL || e.discipline === discipline),
  )
  return (
    <>
      <div className="filters">
        <label>
          An
          <select value={year} onChange={(e) => setYear(e.target.value)}>
            <option value={ALL}>Toți anii</option>
            {uniq(events.map((e) => e.year)).map((y) => (
              <option key={y}>{y}</option>
            ))}
          </select>
        </label>
        <label>
          Probă
          <select value={discipline} onChange={(e) => setDiscipline(e.target.value)}>
            <option value={ALL}>Toate probele</option>
            {uniq(events.map((e) => e.discipline))
              .sort((a, b) => a.localeCompare(b, 'ro'))
              .map((d) => (
                <option key={d}>{d}</option>
              ))}
          </select>
        </label>
        <p role="status" className="filters__count">
          {count(shown.length, 'O competiție', 'competiții')}
        </p>
      </div>
      {shown.length === 0 && <p>Nicio competiție publicată pentru alegerea făcută.</p>}
      {uniq(shown.map((e) => e.year)).map((y) => (
        <div key={y} className="year">
          <h3>{y}</h3>
          <ul className="calendar">
            {shown
              .filter((e) => e.year === y)
              .map((e) => (
                <li key={e.start + e.discipline + e.stage}>
                  <p className="events__when">{e.when}</p>
                  <div>
                    <h4>{e.discipline}</h4>
                    <p>{e.stage}</p>
                  </div>
                  <div>
                    <p>{e.place}</p>
                    {e.note && <p className="small">{e.note}</p>}
                  </div>
                  <p>
                    <a href={e.source} rel="noopener">
                      Anunțul<span aria-hidden="true">&nbsp;↗</span>
                      <span className="sr-only">
                        : {e.discipline}, {e.when} (pe frpsc.ro)
                      </span>
                    </a>
                  </p>
                </li>
              ))}
          </ul>
        </div>
      ))}
    </>
  )
}
