'use client'
import Link from 'next/link'
import React from 'react'

import { DAYS, dayNumber, formatDate, monthName, weekday } from './dates'
import type { Period } from './types'
import { useNow } from './useNow'

const short = (ymd: string) => `${dayNumber(ymd)} ${monthName(ymd)}`

/** Where today falls in the school year. Weekends between two periods count as
 *  part of the one that follows. */
const today = (periods: Period[], ymd: string) => {
  const i = periods.findIndex((p) => ymd <= p.to)
  if (i < 0 || (i === 0 && ymd < periods[0]!.from)) return null
  return { period: periods[i]!, next: periods.slice(i + 1).find((p) => p.kind === 'curs') }
}

export const YearNow: React.FC<{ year: string; periods: Period[] }> = ({ year, periods }) => {
  const now = useNow()
  const at = now && today(periods, now.ymd)
  let main = `Anul școlar ${year}`
  let rest = `Cursurile încep pe ${formatDate(periods[0]!.from)}.`
  if (at?.period.kind === 'curs') {
    main = 'Cursurile sunt în desfășurare'
    rest = `Perioada aceasta de cursuri se încheie pe ${formatDate(at.period.to)}.`
  } else if (at) {
    main = `${at.period.name}, până pe ${short(at.period.to)}`
    rest = at.next
      ? `Cursurile se reiau ${DAYS[weekday(at.next.from)]}, ${formatDate(at.next.from)}.`
      : 'Anul școlar s-a încheiat.'
  } else if (now && now.ymd > periods.at(-1)!.to) {
    rest = 'Anul școlar s-a încheiat. Structura anului următor apare după publicare.'
  }
  return (
    <div className="year-now">
      <p>
        <strong>{main}</strong>
        <span>{rest}</span>
      </p>
      <Link href="/inscrieri#an-scolar">Structura anului școlar</Link>
    </div>
  )
}

export const YearTable: React.FC<{ periods: Period[] }> = ({ periods }) => {
  const now = useNow()
  const current = now ? today(periods, now.ymd)?.period : undefined
  return (
    <table className="data">
      <thead>
        <tr>
          <th scope="col">Perioada</th>
          <th scope="col">De la</th>
          <th scope="col">Până la</th>
          <th scope="col">Săptămâni</th>
        </tr>
      </thead>
      {[...new Set(periods.map((p) => p.semester))].map((s) => (
        <tbody key={s}>
          <tr className="group-row">
            <th colSpan={4} scope="rowgroup">
              {s}
            </th>
          </tr>
          {periods
            .filter((p) => p.semester === s)
            .map((p) => (
              <tr data-kind={p.kind} key={p.from}>
                <th scope="row">
                  {p.name}
                  {p === current && <span className="tag">acum</span>}
                </th>
                <td data-label="De la">{formatDate(p.from)}</td>
                <td data-label="Până la">{formatDate(p.to)}</td>
                <td data-label="Săptămâni">{p.weeks ?? '–'}</td>
              </tr>
            ))}
        </tbody>
      ))}
    </table>
  )
}
