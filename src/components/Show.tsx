'use client'
import React from 'react'
import { moment } from '@/utilities/dates'
import { useNow } from '@/utilities/useNow'

/** Shows its content from `from` until `until`, in Romanian time: a day (from midnight) or a day with an hour. `built` is the day of the build. */
export const Show: React.FC<{ from?: string; until?: string; built: string; children: React.ReactNode }> = ({ from, until, built, children }) => {
  const now = useNow()
  const at = now ? moment(now) : built
  return (from && at < from) || (until && at >= until) ? null : <>{children}</>
}
