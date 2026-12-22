'use client'

import React, { useSyncExternalStore } from 'react'

/** Today in Romania as YYYY-MM-DD, or null while the page is being built: pages
 *  are built once and read for months, so "ended" is decided in the browser. */
const today = () => new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Bucharest' }).format()
const never = () => () => {}

export const EventStatus: React.FC<{ start: string; end: string }> = ({ start, end }) => {
  const now = useSyncExternalStore(never, today, () => null)
  if (!now) return null
  return (
    <span className="status">{now < start ? 'Urmează' : now <= end ? 'Astăzi' : 'Încheiat'}</span>
  )
}
