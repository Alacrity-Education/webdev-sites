'use client'
import React from 'react'
import { useNow } from '../lib/useNow'
import { over } from './Events'

/** Shown once the event is over, worked out in the visitor's browser. */
export function Ended({ end, time }: { end: string; time?: string }) {
  const now = useNow()
  if (!now || !over({ end, time }, now)) return null
  return (
    <div className="notice">
      <p>
        <strong>Evenimentul s-⁠a încheiat.</strong>
      </p>
    </div>
  )
}
