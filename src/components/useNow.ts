'use client'
import { useEffect, useState } from 'react'

import { nowInRomania, type Now } from '@/site/dates'

/** The build time while prerendering, then the current time in Romania, refreshed each minute. */
export const useNow = (built: Now): Now => {
  const [now, setNow] = useState(built)
  useEffect(() => {
    const tick = () => setNow(nowInRomania())
    tick()
    const id = setInterval(tick, 60_000)
    return () => clearInterval(id)
  }, [])
  return now
}
