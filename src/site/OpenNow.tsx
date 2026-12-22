'use client'
import React from 'react'
import { openStatus, type Hours } from './dates'
import { useNow } from './useNow'

/** Open or closed now, in Romanian time. Without scripts it prints the plain rule. */
export const OpenNow: React.FC<{ hours: Hours; fallback: string }> = ({ hours, fallback }) => {
  const now = useNow()
  if (!now) return <p className="open-now">{fallback}</p>
  const s = openStatus(now, hours)
  return (
    <p className={`open-now${s.open ? ' is-open' : ''}`}>
      <span>
        <strong>{s.label}</strong>
        {s.detail && `, ${s.detail}`}
      </span>
    </p>
  )
}

/** The event is over: known only in the browser, because the page is built once. */
export const Past: React.FC<{ until: string }> = ({ until }) => {
  const now = useNow()
  return now && until < now.ymd ? <p className="past">Eveniment încheiat</p> : null
}

/** Hides exhibitions whose last day has passed. */
export const WhileOpen: React.FC<{ until?: string; children: React.ReactNode }> = ({ until, children }) => {
  const now = useNow()
  return now && until && until < now.ymd ? null : <>{children}</>
}
