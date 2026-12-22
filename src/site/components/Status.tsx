'use client'
import React from 'react'
import { CHECKED_YMD, statusOf } from '../status'
import { useNow } from '../lib/useNow'

/** "În desfășurare" or "Încheiat", from the published dates and today's date in Romania. */
export function Status({ start, end, lang }: { start?: string; end?: string; lang: 'ro' | 'en' }) {
  const now = useNow()
  const s = statusOf(start, end, now?.ymd ?? CHECKED_YMD)
  if (!s) return null
  const label = { ro: { on: 'În desfășurare', off: 'Încheiat' }, en: { on: 'Under way', off: 'Completed' } }[lang][s]
  return <span className={`status status-${s}`}>{label}</span>
}
