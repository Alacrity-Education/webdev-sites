'use client'
import React from 'react'
import { type Hours, openStatus } from '@/utilities/dates'
import { useNow } from '@/utilities/useNow'

const eight: [string, string] = ['08:00', '16:00']
const week = [eight, eight, eight, eight, eight, null, null]

/** Whether orders are taken right now. */
export const OpenNow: React.FC<{ from: string; to: string }> = ({ from, to }) => {
  const now = useNow()
  if (!now) return null
  const hours: Hours = { week, special: { periods: [{ from, to, hours: null }] }, holidays: 'ask' }
  const s = openStatus(now, hours)
  return (
    <p className="open-now" data-open={s.open || undefined}>
      {s.label}
      {s.detail && `, ${s.detail}`}
    </p>
  )
}
