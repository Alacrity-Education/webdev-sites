'use client'
import { useEffect, useState } from 'react'

/** Build time in the exported HTML, then the visitor's own clock. */
export const useNow = (builtAt: number) => {
  const [now, setNow] = useState(builtAt)
  useEffect(() => setNow(Date.now()), [])
  return now
}
