'use client'
import React from 'react'
import { useNow } from '@/utilities/useNow'

/** Shows its content from the day `from` until the day before `until`, in Romanian time. `built` is the day of the build. */
export const Show: React.FC<{ from?: string; until?: string; built: string; children: React.ReactNode }> = ({ from, until, built, children }) => {
  const day = useNow()?.ymd ?? built
  return (from && day < from) || (until && day >= until) ? null : <>{children}</>
}
