'use client'
import React from 'react'
import { useNow } from '../lib/useNow'
import { CHECKED_YMD } from '../status'

/** Hides a project from the day after it ends. */
export function OnlyCurrent({ items, none }: { items: { slug: string; end: string; node: React.ReactNode }[]; none: string }) {
  const today = useNow()?.ymd ?? CHECKED_YMD
  const on = items.filter((i) => i.end >= today)
  return on.length ? (
    <ul className="cards four">
      {on.map((i) => (
        <React.Fragment key={i.slug}>{i.node}</React.Fragment>
      ))}
    </ul>
  ) : (
    <p>{none}</p>
  )
}
