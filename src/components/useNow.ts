'use client'

import { useEffect, useState } from 'react'

import { nowInRomania, type Now } from '@/lib/dates'

/** Null while prerendering, then the current time in Romania, refreshed each minute. */
export const useNow = (): Now | null => {
  const [now, setNow] = useState<Now | null>(null)
  useEffect(() => {
    const tick = () => setNow(nowInRomania())
    tick()
    const id = setInterval(tick, 60_000)
    return () => clearInterval(id)
  }, [])
  return now
}
