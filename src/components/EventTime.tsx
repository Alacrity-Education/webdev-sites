'use client'
import React from 'react'
import { UI } from '@/i18n'
import { daysBetween } from '@/lib/dates'
import { useNow } from '@/lib/useNow'
import type { Lang } from '@/types'

type Dates = { from: string; to: string }

/** "Starts in 7 days", "running now" or "ended", worked out in the visitor's browser in Romanian time. */
export const EventStatus: React.FC<Dates & { lang: Lang }> = ({ from, to, lang }) => {
  const now = useNow()
  const t = UI[lang]
  const text = !now ? ' ' : now.ymd > to ? t.ended : now.ymd >= from ? t.running : t.in(daysBetween(now.ymd, from))
  return <span className="status">{text}</span>
}

/** Shows `children` until the last day is over, then `after` (or nothing). */
export const UntilEnd: React.FC<{ to: string; after?: React.ReactNode; children: React.ReactNode }> = ({ to, after = null, children }) => {
  const now = useNow()
  return <>{now && now.ymd > to ? after : children}</>
}
