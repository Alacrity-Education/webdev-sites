'use client'
import React from 'react'
import { useNow } from '../lib/useNow'
import { over } from '../lib/events'

/** Shown once the event is over, worked out in the visitor's browser. */
export function Ended({
  end,
  time,
  children,
}: {
  end: string
  time?: string
  children: React.ReactNode
}) {
  const now = useNow()
  if (!now || !over({ end, time }, now)) return null
  return <div className="notice">{children}</div>
}
