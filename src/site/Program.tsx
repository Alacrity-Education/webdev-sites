'use client'

import React from 'react'

import { addDays, DAYS, formatDate, isHoliday, openStatus, todayInWeek, weekday, type Hours, type Now } from './dates'
import { tipo } from './Text'
import { useNow } from './useNow'

const birou: Hours = {
  week: [['7:30', '16:00'], ['7:30', '16:00'], ['7:30', '16:00'], ['7:30', '16:00'], ['7:30', '13:30'], null, null],
  special: { periods: [] },
}

/** Office hours, with today marked. */
export const Program: React.FC = () => {
  const now = useNow()
  const azi = now && todayInWeek(now, birou)
  const stare = now && openStatus(now, birou)
  return (
    <div className="program">
      <table>
        <caption>Program obișnuit</caption>
        <tbody>
          {birou.week.slice(0, 5).map((h, i) => (
            <tr key={i} data-azi={(azi?.row === i && azi.usual) || undefined}>
              <th scope="row">{DAYS[i]}{azi?.row === i && <span> ({azi.note})</span>}</th>
              <td>{h!.join('–')}</td>
            </tr>
          ))}
        </tbody>
      </table>
      {stare && <p className="stare" data-deschis={stare.open || undefined}><strong>{stare.label}</strong>{stare.detail && `, ${stare.detail}`}</p>}
    </div>
  )
}

const ultimaJoi = (an: number, luna: number) => {
  let zi = addDays(`${luna === 12 ? an + 1 : an}-${String((luna % 12) + 1).padStart(2, '0')}-01`, -1)
  while (weekday(zi) !== 3) zi = addDays(zi, -1)
  return zi
}
/** The next `n` last Thursdays; today's counts until 14:00. */
export const urmatoarele = (now: Now, n: number) => {
  const zile: string[] = []
  let [an, luna] = [Number(now.ymd.slice(0, 4)), Number(now.ymd.slice(5, 7))]
  while (zile.length < n) {
    const zi = ultimaJoi(an, luna)
    if (zi > now.ymd || (zi === now.ymd && now.minutes < 14 * 60)) zile.push(zi)
    if (++luna > 12) [an, luna] = [an + 1, 1]
  }
  return zile
}

/** Public audiences: the rule as published, then the dates it gives. */
export const Audiente: React.FC = () => {
  const now = useNow()
  return (
    <div className="audiente">
      <p className="mare">Ultima joi din fiecare lună, <span className="intreg">10:00–14:00</span></p>
      {now && (
        <>
          <h3>Următoarele date, calculate după această regulă</h3>
          <ul>
            {urmatoarele(now, 3).map((zi) => (
              <li key={zi}>
                <time dateTime={zi}>{tipo(formatDate(zi))}</time>
                {(isHoliday(zi) || zi.endsWith('-12-31')) && ' (zi de sărbători: întreabă dacă se țin)'}
              </li>
            ))}
          </ul>
        </>
      )}
      <p className="mic">Asociația nu publică un calendar. Confirmă data când te programezi.</p>
    </div>
  )
}
