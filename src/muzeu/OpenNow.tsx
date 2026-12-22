'use client'
import React, { useEffect, useState } from 'react'

/**
 * Whether the museum is open by its regular hours, in Turda's time zone. The
 * page is static, so the server prints the plain hours and this replaces them.
 */
const DAYS = ['duminică', 'luni', 'marți', 'miercuri', 'joi', 'vineri', 'sâmbătă']
const EN = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']

const read = () => {
  const parts = new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Europe/Bucharest',
    weekday: 'short',
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  }).formatToParts(new Date())
  const get = (t: string) => parts.find((p) => p.type === t)?.value ?? ''
  const day = EN.indexOf(get('weekday'))
  const now = Number(get('hour')) * 60 + Number(get('minute'))
  if (day !== 1 && now >= 540 && now < 980) return { open: true, text: 'Deschis acum. Ultimul acces la 16:20.' }
  if (day !== 1 && now >= 980 && now < 1020) return { open: false, text: 'Ultimul acces de azi a fost la 16:20.' }
  const next = day !== 1 && now < 540 ? day : (day + 1) % 7
  const opens = next === 1 ? 2 : next
  return {
    open: false,
    text: `Închis acum. Deschide ${opens === day ? 'azi' : DAYS[opens]} la 09:00.`,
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
