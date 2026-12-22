'use client'
import React, { useEffect, useState } from 'react'

/**
 * Whether the museum is open by its regular hours, in Turda's time zone. The
 * page is static, so the server prints the plain hours and this replaces them.
 * The museum does not publish its hours on public holidays, so on those days
 * this says to call instead of claiming that it is open.
 */
const DAYS = ['duminică', 'luni', 'marți', 'miercuri', 'joi', 'vineri', 'sâmbătă']
const EN = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']
const DAY_MS = 86_400_000

/** Romanian public holidays with a fixed date, as month-day. */
const FIXED = ['1-1', '1-2', '1-6', '1-7', '1-24', '5-1', '6-1', '8-15', '11-30', '12-1', '12-25', '12-26']

/** Orthodox Easter Sunday (Meeus), at UTC midnight. The 13 days hold until 2099. */
const easter = (y: number) => {
  const d = (19 * (y % 19) + 15) % 30
  const e = (2 * (y % 4) + 4 * (y % 7) - d + 34) % 7
  const n = d + e + 114
  return Date.UTC(y, Math.floor(n / 31) - 1, (n % 31) + 1 + 13)
}

const isHoliday = (t: number) => {
  const d = new Date(t)
  if (FIXED.includes(`${d.getUTCMonth() + 1}-${d.getUTCDate()}`)) return true
  const fromEaster = (t - easter(d.getUTCFullYear())) / DAY_MS
  return [-2, 0, 1, 49, 50].includes(fromEaster)
}

const read = () => {
  const parts = new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Europe/Bucharest',
    year: 'numeric',
    month: 'numeric',
    day: 'numeric',
    weekday: 'short',
    hour: '2-digit',
    minute: '2-digit',
    hourCycle: 'h23',
  }).formatToParts(new Date())
  const get = (t: string) => parts.find((p) => p.type === t)?.value ?? ''
  const day = EN.indexOf(get('weekday'))
  const today = Date.UTC(Number(get('year')), Number(get('month')) - 1, Number(get('day')))
  const now = Number(get('hour')) * 60 + Number(get('minute'))

  if (isHoliday(today)) return { open: false, text: 'Sărbătoare legală: sunați înainte.' }
  if (day !== 1 && now >= 540 && now < 980) return { open: true, text: 'Deschis acum. Ultimul acces la 16:20.' }
  if (day !== 1 && now >= 980 && now < 1020) return { open: false, text: 'Ultimul acces de azi a fost la 16:20.' }

  let ahead = day !== 1 && now < 540 ? 0 : 1
  if ((day + ahead) % 7 === 1) ahead += 1
  if (isHoliday(today + ahead * DAY_MS)) return { open: false, text: 'Închis acum. Urmează o sărbătoare legală.' }
  return {
    open: false,
    text: `Închis acum. Deschide ${ahead === 0 ? 'azi' : DAYS[(day + ahead) % 7]} la 09:00.`,
  }
}

export const OpenNow: React.FC<{ fallback: string }> = ({ fallback }) => {
  const [state, setState] = useState<{ open: boolean; text: string } | null>(null)
  useEffect(() => {
    setState(read())
    const t = setInterval(() => setState(read()), 60_000)
    return () => clearInterval(t)
  }, [])
  return (
    <span className={`open-now${state?.open ? ' is-open' : ''}`}>{state ? state.text : fallback}</span>
  )
}
