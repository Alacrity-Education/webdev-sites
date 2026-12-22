'use client'
import React from 'react'
import { formatRange } from './dates'
import { useNow } from './useNow'

/** The dates of an event, and whether it is over, computed in the browser. */
export const EventDate: React.FC<{ start: string; end?: string }> = ({ start, end }) => {
  const now = useNow()
  const state = !now ? '' : (end ?? start) < now.ymd ? 'încheiat' : start <= now.ymd ? 'în desfășurare' : 'urmează'
  return (
    <>
      <time dateTime={start}>{formatRange(start, end)}</time>
      {state && <span className="state"> · {state}</span>}
    </>
  )
}
