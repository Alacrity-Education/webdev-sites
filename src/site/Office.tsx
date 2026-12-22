'use client'
import React, { useState } from 'react'
import { DAYS, addDays, dayOn, formatDate, formatRange, isHoliday, weekday } from './dates'
import type { Hours, Now } from './dates'
import { hour } from './describe'
import { keep } from './ui'
import { useNow } from './useNow'

const range = (from: string, to: string) => formatRange(from, to).replace(/ /g, ' ').replace('– ', '– ')
const minutes = (t: string) => Number(t.slice(0, 2)) * 60 + Number(t.slice(3))

/** A day of the usual week inside a period for which nothing was published. */
const unannounced = (ymd: string, h: Hours) =>
  !!h.week[weekday(ymd)] && !isHoliday(ymd) && h.special.periods.some((p) => p.ask && p.from <= ymd && ymd <= p.to)

const status = (now: Now, h: Hours) => {
  if (isHoliday(now.ymd)) return 'Azi este sărbătoare legală. Sunați înainte de a veni.'
  if (unannounced(now.ymd, h)) return 'Programul de azi nu este publicat. Sunați înainte de a veni.'
  const today = dayOn(now.ymd, h).hours
  if (today) {
    const [from, to] = today
    if (now.minutes < minutes(from)) return `Azi se deschide la ${hour(from)}.`
    if (now.minutes < minutes(to)) return `Deschis acum, până la ${hour(to)}.`
  }
  for (let i = 1; i < 15; i++) {
    const ymd = addDays(now.ymd, i)
    if (unannounced(ymd, h) || (h.week[weekday(ymd)] && isHoliday(ymd))) break
    if (dayOn(ymd, h).hours) return `Închis acum. Se deschide ${DAYS[weekday(ymd)]}, ${formatDate(ymd)}.`
  }
  return 'Închis acum. Sunați înainte de a veni.'
}

/** Open or closed now, and the periods without published hours. The served page carries every period. */
export const Status: React.FC<{ hours: Hours }> = ({ hours }) => {
  const now = useNow()
  const periods = hours.special.periods.filter((p) => p.text && (!now || now.ymd <= p.to))
  return (
    <div className="status">
      <p className="now">{now ? keep(status(now, hours)) : ' '}</p>
      {periods.map((p) => (
        <p key={p.from} className="alert">
          <strong>{range(p.from, p.to)}:</strong> {keep(p.text ?? '')}
        </p>
      ))}
    </div>
  )
}

export const CopyIban: React.FC<{ iban: string }> = ({ iban }) => {
  const [done, setDone] = useState(false)
  return (
    <button
      type="button"
      className="button copy"
      onClick={() =>
        navigator.clipboard
          ?.writeText(iban.replace(/\s/g, ''))
          .then(() => setDone(true))
          .catch(() => setDone(false))
      }
    >
      <span aria-live="polite">{done ? 'Cont copiat' : 'Copiați contul'}</span>
    </button>
  )
}
