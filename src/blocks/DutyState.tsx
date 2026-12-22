'use client'
import React from 'react'
import { useNow } from '@/utilities/useNow'

/** Whether a period (YYYY-MM-DD, both ends included) is running or over. Decided in the browser. */
export const DutyState: React.FC<{ from: string; to: string }> = ({ from, to }) => {
  const today = useNow()?.ymd
  if (!today || today < from) return null
  return today <= to ? <span className="tag">în curs</span> : <span className="tag tag-past">perioadă încheiată</span>
}
