'use client'
import React from 'react'

import { formatDate } from './dates'
import { useNow } from './useNow'

/** Shown up to and including `day`; afterwards `then` takes its place. */
export const Until: React.FC<{ day: string; children: React.ReactNode; then?: React.ReactNode }> = ({
  day,
  children,
  then = null,
}) => {
  const now = useNow()
  return <>{now && now.ymd > day ? then : children}</>
}

/** Shown only between the two days, both included. */
export const During: React.FC<{ from: string; to: string; children: React.ReactNode }> = ({ from, to, children }) => {
  const now = useNow()
  return <>{now && from <= now.ymd && now.ymd <= to ? children : null}</>
}

/** Where a holiday package stands today, computed in the visitor's browser in Romanian time. */
export const PackageStatus: React.FC<{ from: string; to: string; payBy: string }> = ({ from, to, payBy }) => {
  const now = useNow()
  if (!now) return null
  const [kind, text] =
    now.ymd > to
      ? ['over', 'Încheiată']
      : now.ymd >= from
        ? ['on', 'În desfășurare']
        : now.ymd > payBy
          ? ['ask', `Termenul de plată (${formatDate(payBy)}) a trecut: sunați pentru locuri`]
          : ['on', `Plata integrală până la ${formatDate(payBy)}`]
  return <p className={`tag tag--${kind}`}>{text}</p>
}
