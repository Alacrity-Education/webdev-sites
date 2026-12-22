'use client'
import React, { useEffect, useState } from 'react'
import type { Lang } from '../i18n'

/**
 * Pages are built once and then stay online, so "over" is worked out again in
 * the visitor's browser. Without it an event would look current until the next build.
 */
export const useNow = (built: number) => {
  const [now, setNow] = useState(built)
  useEffect(() => setNow(Date.now()), [])
  return now
}

export function Status({
  lang,
  ends,
  built,
  status,
}: {
  lang: Lang
  ends: number
  built: number
  status?: 'anulat' | 'amanat'
}) {
  const over = useNow(built) > ends
  const ro = lang === 'ro'
  if (status === 'anulat') return <span className="tag tag-off">{ro ? 'Anulat' : 'Elmaradt'}</span>
  if (status === 'amanat')
    return <span className="tag tag-off">{ro ? 'Amânat' : 'Elhalasztva'}</span>
  return over ? (
    <span className="tag">{ro ? 'Încheiat' : 'Lezajlott'}</span>
  ) : (
    <span className="tag tag-on">{ro ? 'Urmează' : 'Hamarosan'}</span>
  )
}

/** Shows `children` until `until`, then `after`. */
export function Until({
  until,
  built,
  children,
  after,
}: {
  until: number
  built: number
  children: React.ReactNode
  after?: React.ReactNode
}) {
  return <>{useNow(built) > until ? after : children}</>
}

/** Red while the event is ahead, pale once it is over or called off. */
export function DateBlock({
  ends,
  built,
  off,
  children,
}: {
  ends: number
  built: number
  off?: boolean
  children: React.ReactNode
}) {
  const over = useNow(built) > ends
  return <p className={over || off ? 'date' : 'date date-on'}>{children}</p>
}
