'use client'
import React from 'react'
import { HOURS } from '../facts'
import { openStatus } from '../lib/dates'
import { useNow } from '../lib/useNow'

/** "Open now", worked out in the visitor's browser on Romanian time. */
export function OpenNow() {
  const now = useNow()
  if (!now) return null
  const s = openStatus(now, HOURS)
  return (
    <span className="note">
      <strong>{s.label}</strong>
      {s.detail && `, ${s.detail}`}
    </span>
  )
}
