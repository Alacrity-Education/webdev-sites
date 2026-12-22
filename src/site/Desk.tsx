'use client'
import React from 'react'
import { openStatus, todayInWeek, type Hours } from './dates'
import { useNow } from './useNow'

const LONG: [string, string] = ['10:30', '16:30']
const HOURS: Hours = { week: [LONG, LONG, LONG, LONG, ['10:30', '14:00'], null, null], special: { periods: [] } }
/** Between Christmas and Epiphany the usual hours may not apply, and none are published. */
const winterBreak = (ymd: string) => ymd.slice(5) >= '12-24' || ymd.slice(5) <= '01-07'

/** The ticket desk: is it open now, and the usual week. */
export function Desk() {
  const now = useNow()
  const off = now && winterBreak(now.ymd)
  const status = now && !off ? openStatus(now, HOURS) : null
  const today = now && !off ? todayInWeek(now, HOURS) : null
  const mark = (rows: number[]) =>
    today && rows.includes(today.row) && today.usual ? <span className="soft"> (azi)</span> : null
  return (
    <>
      {off && (
        <p>
          <strong>Programul casieriei între Crăciun și Bobotează nu este publicat.</strong> Sună înainte de a veni.
        </p>
      )}
      {status && (
        <p>
          <span className={status.open ? 'tag' : 'tag past'}>{status.label}</span> {status.detail}
        </p>
      )}
      <table className="hours">
        <caption>Casa de bilete, program obișnuit</caption>
        <tbody>
          <tr>
            <th scope="row">Luni–joi{mark([0, 1, 2, 3])}</th>
            <td>10:30–16:30</td>
          </tr>
          <tr>
            <th scope="row">Vineri{mark([4])}</th>
            <td>10:30–14:00</td>
          </tr>
          <tr>
            <th scope="row">În zilele cu spectacol</th>
            <td>și cu o oră înainte, în orice zi</td>
          </tr>
        </tbody>
      </table>
    </>
  )
}
